import { EmailMessage } from "cloudflare:email";

const SENDER = "hello@inside-languages.com";
const RECIPIENTS = ["tkko989@gmail.com", "lianacorazon515@gmail.com"];
const MAINTENANCE_MODE = false;

const OFFLINE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, nofollow" />
  <title>Inside Languages — Temporarily Offline</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 24px;
      background: #FAF5EE;
      color: #163032;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    main {
      max-width: 480px;
      width: 100%;
      background: #FFFFFF;
      border: 1px solid rgba(18, 105, 108, 0.14);
      border-radius: 24px;
      padding: 40px 32px;
      text-align: center;
      box-shadow: 0 12px 32px rgba(18, 105, 108, 0.08);
    }
    .badge {
      display: inline-block;
      background: #FCECE7;
      color: #B84A32;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      padding: 6px 14px;
      border-radius: 999px;
      margin-bottom: 18px;
    }
    h1 {
      font-family: Georgia, "Times New Roman", serif;
      font-size: 28px;
      line-height: 1.25;
      color: #12696C;
      margin-bottom: 12px;
    }
    p {
      font-size: 16px;
      line-height: 1.6;
      color: #4C6567;
    }
  </style>
</head>
<body>
  <main>
    <div class="badge">Inside Languages</div>
    <h1>Temporarily Offline</h1>
    <p>We&rsquo;re currently making updates behind the scenes. Please check back soon.</p>
  </main>
</body>
</html>`;

function cleanHeader(value) {
  return String(value || "").replace(/[\r\n]+/g, " ").trim().slice(0, 140);
}

function toBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export default {
  async email(message, env, ctx) {
    const results = await Promise.allSettled(
      RECIPIENTS.map((rcpt) => message.forward(rcpt))
    );
    const summary = results.map((r, i) => ({
      recipient: RECIPIENTS[i],
      status: r.status,
      reason: r.status === "rejected" ? String(r.reason) : undefined,
    }));
    console.log(JSON.stringify({ event: "email_forwarded", from: message.from, to: message.to, summary }));
    if (results.every((r) => r.status === "rejected")) {
      message.setReject("Unable to forward email to recipients.");
    }
  },

  async fetch(request, env) {
    const url = new URL(request.url);

    if (MAINTENANCE_MODE) {
      if (url.pathname === "/api/contact") {
        return Response.json(
          { ok: false, error: "Site is temporarily offline." },
          { status: 503, headers: { "Retry-After": "86400", "Cache-Control": "no-store" } }
        );
      }
      return new Response(OFFLINE_HTML, {
        status: 503,
        headers: {
          "Content-Type": "text/html; charset=UTF-8",
          "Retry-After": "86400",
          "Cache-Control": "no-store",
          "X-Robots-Tag": "noindex, nofollow",
        },
      });
    }

    // Canonical 301 redirect: www.inside-languages.com -> inside-languages.com
    if (url.hostname === "www.inside-languages.com") {
      url.hostname = "inside-languages.com";
      return Response.redirect(url.toString(), 301);
    }

    // Handle booking form submissions directly via Cloudflare Email Routing binding
    if (url.pathname === "/api/contact" && request.method === "POST") {
      try {
        const body = await request.json();

        // Quietly accept honeypot spam without sending email
        if (body?.botField) {
          return Response.json({ ok: true }, { status: 200 });
        }

        const name = cleanHeader(body?.name);
        const contact = cleanHeader(body?.contact);
        const program = cleanHeader(body?.program || "Not specified");
        const level = cleanHeader(body?.level || "Not specified");
        const lang = cleanHeader(body?.lang || "en");
        const goal = String(body?.goal || "").trim().slice(0, 2000);

        if (!name || !contact || body?.privacyAccepted !== true) {
          return Response.json(
            { ok: false, error: "Name, contact, and privacy consent are required." },
            { status: 400 }
          );
        }

        const textBody = [
          "New Intro Call Request — Inside Languages",
          "-----------------------------------------",
          `Name:            ${name}`,
          `Contact:         ${contact}`,
          `Program:         ${program}`,
          `Level:           ${level}`,
          `Site Lang:       ${lang}`,
          `Privacy Consent: Accepted (GDPR/AVG)`,
          "",
          "Goal / Message:",
          goal || "(none provided)",
          "",
          `Submitted at: ${new Date().toISOString()}`,
        ].join("\r\n");

        const encodedBody = toBase64Utf8(textBody);
        const subjectUtf8 = `=?UTF-8?B?${toBase64Utf8(`Inside Languages — Intro Call: ${name}`)}?=`;
        const dateStr = new Date().toUTCString();

        const sendResults = await Promise.allSettled(
          RECIPIENTS.map((recipient) => {
            const msgId = `<${Date.now()}.${crypto.randomUUID()}@inside-languages.com>`;
            const rawMime =
              `From: Inside Languages <${SENDER}>\r\n` +
              `To: ${recipient}\r\n` +
              `Subject: ${subjectUtf8}\r\n` +
              `Date: ${dateStr}\r\n` +
              `Message-ID: ${msgId}\r\n` +
              `MIME-Version: 1.0\r\n` +
              `Content-Type: text/plain; charset=UTF-8\r\n` +
              `Content-Transfer-Encoding: base64\r\n` +
              `\r\n` +
              `${encodedBody}\r\n`;
            return env.BOOKING_EMAIL.send(new EmailMessage(SENDER, recipient, rawMime));
          })
        );

        const delivered = sendResults.filter((r) => r.status === "fulfilled").length;
        console.log(JSON.stringify({ event: "booking_submitted", program, level, lang, delivered }));

        if (delivered === 0) {
          throw new Error("All recipient deliveries failed");
        }
        return Response.json({ ok: true }, { status: 200 });
      } catch (err) {
        console.error(JSON.stringify({ event: "booking_error", message: String(err) }));
        return Response.json({ ok: false, error: "Failed to submit request." }, { status: 500 });
      }
    }

    if (url.pathname === "/api/waitlist" && request.method === "POST") {
      try {
        const body = await request.json();

        // Quietly accept honeypot spam without sending email
        if (body?.botField) {
          return Response.json({ ok: true }, { status: 200 });
        }

        const name = cleanHeader(body?.name);
        const email = cleanHeader(body?.email);
        const allowedInterests = ["premium", "packs"];
        const interests = Array.isArray(body?.interests)
          ? [...new Set(body.interests.map((v) => String(v || "").trim()).filter((v) => allowedInterests.includes(v)))]
          : [];
        const level = cleanHeader(body?.level || "Not specified");
        const lang = cleanHeader(body?.lang || "en");
        const message = String(body?.message || "").trim().slice(0, 1000);
        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!name || !emailValid || interests.length < 1 || body?.consent !== true) {
          return Response.json(
            { ok: false, error: "Name, valid email, at least one interest and consent are required." },
            { status: 400 }
          );
        }

        const interestLabel = interests.join(" + ");
        const textBody = [
          "New Waitlist Signup — Inside Languages",
          "--------------------------------------",
          `Name:      ${name}`,
          `Email:     ${email}`,
          `Interests: ${interestLabel}`,
          `Level:     ${level}`,
          `Site Lang: ${lang}`,
          `Consent:   Accepted (launch notification)`,
          "",
          "Message:",
          message || "(none provided)",
          "",
          `Submitted at: ${new Date().toISOString()}`,
        ].join("\r\n");

        const encodedBody = toBase64Utf8(textBody);
        const subjectUtf8 = `=?UTF-8?B?${toBase64Utf8(`Inside Languages — Waitlist (${interestLabel}): ${name}`)}?=`;
        const dateStr = new Date().toUTCString();

        const sendResults = await Promise.allSettled(
          RECIPIENTS.map((recipient) => {
            const msgId = `<${Date.now()}.${crypto.randomUUID()}@inside-languages.com>`;
            const rawMime =
              `From: Inside Languages <${SENDER}>\r\n` +
              `To: ${recipient}\r\n` +
              `Subject: ${subjectUtf8}\r\n` +
              `Date: ${dateStr}\r\n` +
              `Message-ID: ${msgId}\r\n` +
              `MIME-Version: 1.0\r\n` +
              `Content-Type: text/plain; charset=UTF-8\r\n` +
              `Content-Transfer-Encoding: base64\r\n` +
              `\r\n` +
              `${encodedBody}\r\n`;
            return env.BOOKING_EMAIL.send(new EmailMessage(SENDER, recipient, rawMime));
          })
        );

        const delivered = sendResults.filter((r) => r.status === "fulfilled").length;
        console.log(JSON.stringify({ event: "waitlist_joined", interests, lang, delivered }));

        if (delivered === 0) {
          throw new Error("All recipient deliveries failed");
        }
        return Response.json({ ok: true }, { status: 200 });
      } catch (err) {
        console.error(JSON.stringify({ event: "waitlist_error", message: String(err) }));
        return Response.json({ ok: false, error: "Failed to join waitlist." }, { status: 500 });
      }
    }

    return env.ASSETS.fetch(request);
  },
};
