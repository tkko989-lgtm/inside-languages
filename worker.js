import { EmailMessage } from "cloudflare:email";

const SENDER = "hello@inside-languages.com";
const RECIPIENT = "tkko989@gmail.com";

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
  async fetch(request, env) {
    const url = new URL(request.url);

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

        if (!name || !contact) {
          return Response.json({ ok: false, error: "Name and contact are required." }, { status: 400 });
        }

        const textBody = [
          "New Intro Call Request — Inside Languages",
          "-----------------------------------------",
          `Name:     ${name}`,
          `Contact:  ${contact}`,
          `Program:  ${program}`,
          `Level:    ${level}`,
          `Site Lang:${lang}`,
          "",
          "Goal / Message:",
          goal || "(none provided)",
          "",
          `Submitted at: ${new Date().toISOString()}`,
        ].join("\r\n");

        const encodedBody = toBase64Utf8(textBody);
        const subjectUtf8 = `=?UTF-8?B?${toBase64Utf8(`Inside Languages — Intro Call: ${name}`)}?=`;
        const msgId = `<${Date.now()}.${crypto.randomUUID()}@inside-languages.com>`;

        const rawMime =
          `From: Inside Languages <${SENDER}>\r\n` +
          `To: ${RECIPIENT}\r\n` +
          `Subject: ${subjectUtf8}\r\n` +
          `Date: ${new Date().toUTCString()}\r\n` +
          `Message-ID: ${msgId}\r\n` +
          `MIME-Version: 1.0\r\n` +
          `Content-Type: text/plain; charset=UTF-8\r\n` +
          `Content-Transfer-Encoding: base64\r\n` +
          `\r\n` +
          `${encodedBody}\r\n`;

        const message = new EmailMessage(SENDER, RECIPIENT, rawMime);
        await env.BOOKING_EMAIL.send(message);

        console.log(JSON.stringify({ event: "booking_submitted", program, level, lang }));
        return Response.json({ ok: true }, { status: 200 });
      } catch (err) {
        console.error(JSON.stringify({ event: "booking_error", message: String(err) }));
        return Response.json({ ok: false, error: "Failed to submit request." }, { status: 500 });
      }
    }

    return env.ASSETS.fetch(request);
  },
};
