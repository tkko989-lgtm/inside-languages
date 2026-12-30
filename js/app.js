/**
 * Inside Languages — Interactive Application Logic
 * Handles:
 * 1. Live Trilingual Switching (EN / RU / ES) + localStorage persistence
 * 2. Hero Living-Phrase Cyclers & Interactive Context Breakdown Lab
 * 3. Privacy-first Click-to-Play YouTube Lesson Embed
 * 4. Program Pre-selection -> Booking Form & Confirmation UX
 * 5. Accessible Mobile Navigation & Smooth Scroll Reveals
 */
(() => {
  const CONFIG = window.INSIDE_LANGUAGES_CONFIG;
  const I18N = window.INSIDE_LANGUAGES_I18N;
  const PHRASES = window.INSIDE_LANGUAGES_PHRASES;

  const pageLang = (document.documentElement.dataset.pageLang || "").trim();
  const state = {
    lang: pageLang || localStorage.getItem("il_lang") || CONFIG.defaultLanguage || "en",
    heroPhraseIdx: 0,
    activePhraseId: PHRASES[0].id,
  };

  if (!I18N[state.lang]) state.lang = "en";

  /* ------------------------------------------------------------------
     Analytics: Google Analytics 4 + EU Consent Mode v2
  ------------------------------------------------------------------ */
  function trackEvent(eventName, params = {}) {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    }
  }

  function expireGaCookies() {
    const host = window.location.hostname;
    const domains = [host, "." + host, ".inside-languages.com", ""];
    document.cookie.split(";").forEach((c) => {
      const name = c.split("=")[0].trim();
      if (!name || (!name.startsWith("_ga") && !name.startsWith("_gid"))) return;
      domains.forEach((d) => {
        const dom = d ? `; domain=${d}` : "";
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${dom}; SameSite=Lax`;
      });
    });
  }

  function initAnalytics() {
    const measurementId = (CONFIG.analytics?.gaMeasurementId || "").trim();
    if (!measurementId) return;

    let gtagLoaded = false;

    const loadGtagScript = () => {
      if (gtagLoaded) return;
      gtagLoaded = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag() {
        window.dataLayer.push(arguments);
      };
      window.gtag("consent", "default", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "granted",
      });
      window.gtag("js", new Date());
      window.gtag("config", measurementId, { anonymize_ip: true });

      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
      document.head.appendChild(script);
    };

    const savedConsent = localStorage.getItem("il_analytics_consent");
    if (savedConsent === "granted") {
      loadGtagScript();
    }

    const banner = document.getElementById("cookie-banner");
    const acceptBtn = document.getElementById("cookie-accept");
    const declineBtn = document.getElementById("cookie-decline");

    const setConsent = (choice) => {
      localStorage.setItem("il_analytics_consent", choice);
      if (choice === "granted") {
        loadGtagScript();
        if (typeof window.gtag === "function") {
          window.gtag("consent", "update", { analytics_storage: "granted" });
        }
      } else {
        if (typeof window.gtag === "function") {
          window.gtag("consent", "update", { analytics_storage: "denied" });
        }
        expireGaCookies();
      }
      if (banner) banner.hidden = true;
    };

    window.IL_OPEN_COOKIE_SETTINGS = () => {
      if (banner) banner.hidden = false;
    };

    if (banner && !savedConsent) {
      banner.hidden = false;
    }

    if (acceptBtn) acceptBtn.addEventListener("click", () => setConsent("granted"));
    if (declineBtn) declineBtn.addEventListener("click", () => setConsent("denied"));

    document.querySelectorAll("[data-open-cookies]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (banner) banner.hidden = false;
      });
    });
  }

  /* ------------------------------------------------------------------
     Helper: Resolve dot-path in translation dictionary
  ------------------------------------------------------------------ */
  function getText(dict, path) {
    return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), dict);
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getInitials(name) {
    const parts = String(name || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2);
    if (parts.length === 0) return "★";
    return parts.map((p) => p.charAt(0).toUpperCase()).join("");
  }

  /* ------------------------------------------------------------------
     1. Apply Translations Across the Page
  ------------------------------------------------------------------ */
  function applyLanguage(lang) {
    if (!I18N[lang]) return;
    state.lang = lang;
    localStorage.setItem("il_lang", lang);
    document.documentElement.lang = lang;

    const dict = I18N[lang];
    document.title = dict.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.meta.description);

    // Update language toggle buttons & route links
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const isCurrent = btn.getAttribute("data-lang-btn") === lang;
      btn.setAttribute("aria-pressed", String(isCurrent));
    });
    document.querySelectorAll("[data-lang-link]").forEach((link) => {
      const isCurrent = link.getAttribute("data-lang-link") === lang;
      if (isCurrent) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    // Update plain text nodes
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = getText(dict, key);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    // Update placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = getText(dict, key);
      if (typeof val === "string") {
        el.setAttribute("placeholder", val);
      }
    });

    // Update aria-labels
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      const val = getText(dict, key);
      if (typeof val === "string") {
        el.setAttribute("aria-label", val);
      }
    });

    // Re-render dynamic lists (practice, programs, pillars, shorts, creds, reviews, steps, faq)
    renderPracticeChips(dict);
    renderProgramLists(dict);
    renderWaitlist(dict);
    renderPillars(dict);
    renderYouTubeSection(dict);
    renderCredentials(dict);
    renderTeacherPortrait();
    renderReviews(dict);
    renderBookingSteps(dict);
    renderSelectOptions(dict);
    renderFaq(dict);
    renderHeroPhrase();
    renderBreakdown(state.activePhraseId);
  }

  function renderPracticeChips(dict) {
    if (!dict.practice) return;
    const trainerChips = document.getElementById("practice-trainer-chips");
    if (trainerChips && dict.practice.trainer?.chips) {
      trainerChips.innerHTML = dict.practice.trainer.chips
        .map((c) => `<span class="meta-chip">${c}</span>`)
        .join("");
    }
    const lessonChips = document.getElementById("practice-lesson-chips");
    if (lessonChips && dict.practice.lesson?.chips) {
      lessonChips.innerHTML = dict.practice.lesson.chips
        .map((c) => `<span class="meta-chip">${c}</span>`)
        .join("");
    }
  }

  function renderTeacherPortrait() {
    const portrait = CONFIG.teacherPortrait;
    if (!portrait || !portrait.enabled || !portrait.src) return;
    const alt = (portrait.alt && portrait.alt[state.lang]) || "Liana — Inside Languages";
    const img = document.getElementById("about-brand-img");
    if (img) {
      img.src = portrait.src;
      img.alt = alt;
      img.classList.add("about-brand-card__img--portrait");
      return;
    }
    const media = document.getElementById("about-brand-media");
    if (media) {
      const portraitImg = document.createElement("img");
      portraitImg.id = "about-brand-img";
      portraitImg.className = "about-brand-card__img about-brand-card__img--portrait";
      portraitImg.src = portrait.src;
      portraitImg.alt = alt;
      portraitImg.loading = "lazy";
      portraitImg.decoding = "async";
      media.innerHTML = "";
      media.appendChild(portraitImg);
    }
  }

  function initAboutBrandVideo() {
    const video = document.getElementById("about-brand-video");
    const replayBtn = document.getElementById("about-brand-replay");
    if (!video || !replayBtn) return;

    const labels = {
      en: { replay: "Replay logo animation", video: "Inside Languages animated brand emblem" },
      ru: { replay: "Повторить анимацию логотипа", video: "Анимированная эмблема Inside Languages" },
      es: { replay: "Repetir animación del logotipo", video: "Emblema animado de Inside Languages" },
    };
    const l = labels[state.lang] || labels.en;
    replayBtn.setAttribute("aria-label", l.replay);
    replayBtn.setAttribute("title", l.replay);
    video.setAttribute("aria-label", l.video);

    let hasAutoplayed = false;
    let isSettled = false;
    let leftAfterEnd = false;
    let activeWanted = false;

    const markReady = () => {
      if (video.readyState >= 2) video.classList.add("is-ready");
    };
    video.setAttribute("webkit-playsinline", "true");
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    if (video.readyState >= 2) markReady();
    ["loadeddata", "canplay", "playing"].forEach((evt) => video.addEventListener(evt, markReady));

    const startPlayback = () => {
      isSettled = false;
      leftAfterEnd = false;
      replayBtn.hidden = true;
      try {
        video.currentTime = 0;
      } catch (e) {}
      const p = video.play();
      if (p && typeof p.then === "function") {
        p.then(markReady).catch(() => {
          isSettled = true;
          replayBtn.hidden = false;
        });
      }
    };

    video.addEventListener("ended", () => {
      isSettled = true;
      replayBtn.hidden = false;
    });

    replayBtn.addEventListener("click", startPlayback);

    video.addEventListener("click", () => {
      if (isSettled || video.paused) {
        startPlayback();
      }
    });

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotionQuery.matches) {
      isSettled = true;
      replayBtn.hidden = false;
      return;
    }

    let rafId = 0;
    const syncBrandVideo = () => {
      rafId = 0;
      if (document.visibilityState === "hidden") {
        if (!video.paused) video.pause();
        return;
      }
      const headerBottom = document.getElementById("site-header")?.getBoundingClientRect().bottom || 0;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const rect = video.getBoundingClientRect();
      const visibleTop = Math.max(rect.top, headerBottom);
      const visibleBottom = Math.min(rect.bottom, vh);
      const visiblePx = Math.max(0, visibleBottom - visibleTop);
      const visibleRatio = rect.height > 0 ? visiblePx / rect.height : 0;

      const shouldPlay = activeWanted
        ? visiblePx > 4
        : visibleRatio >= 0.15 || visiblePx >= 80;

      if (shouldPlay) {
        activeWanted = true;
        if (!hasAutoplayed || video.ended || leftAfterEnd) {
          hasAutoplayed = true;
          startPlayback();
        } else if (video.paused && !isSettled) {
          const p = video.play();
          if (p && typeof p.then === "function") p.then(markReady).catch(() => {});
        }
      } else {
        activeWanted = false;
        if (!video.paused) video.pause();
        if (isSettled) leftAfterEnd = true;
      }
    };

    const scheduleSync = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncBrandVideo);
    };

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(scheduleSync, {
        threshold: [0, 0.05, 0.15, 0.35, 0.65, 1],
        rootMargin: "0px",
      });
      obs.observe(video);
    }

    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });
    document.addEventListener("visibilitychange", scheduleSync);
    syncBrandVideo();
  }

  function renderReviews(dict) {
    const section = document.getElementById("reviews");
    const grid = document.getElementById("reviews-grid");
    const chipsEl = document.getElementById("reviews-stat-chips");
    const list = Array.isArray(CONFIG.reviews) ? CONFIG.reviews : [];
    if (!section || !grid) return;

    section.hidden = false;

    if (chipsEl && Array.isArray(dict.reviews?.statChips)) {
      chipsEl.innerHTML = dict.reviews.statChips
        .map((chip) => `<span class="meta-chip">${escapeHtml(chip)}</span>`)
        .join("");
    }

    grid.classList.toggle("reviews-grid--empty", list.length === 0);
    grid.classList.toggle("reviews-grid--has-reviews", list.length > 0);

    const reviewCards = list
      .map((item) => {
        const rawText = typeof item.text === "string" ? item.text : item.text?.[state.lang] || item.text?.en || "";
        const rawResult =
          typeof item.result === "string" ? item.result : item.result?.[state.lang] || item.result?.en || "";
        const rawName = typeof item.name === "string" ? item.name : item.name?.[state.lang] || item.name?.en || "";
        const initials = item.avatar ? String(item.avatar) : getInitials(rawName);
        const ratingVal = Number(item.rating);
        const hasRating = Number.isInteger(ratingVal) && ratingVal >= 1 && ratingVal <= 5;
        const stars = hasRating ? "★".repeat(ratingVal) + "☆".repeat(5 - ratingVal) : "";

        return `
      <article class="review-card">
        <div>
          ${hasRating ? `<div class="review-card__rating" aria-label="${ratingVal} / 5">${stars}</div>` : ""}
          <p class="review-card__text">“${escapeHtml(rawText)}”</p>
        </div>
        <div class="review-card__meta">
          <div class="review-card__author">
            <span class="review-card__avatar" aria-hidden="true">${escapeHtml(initials)}</span>
            <div>
              <span class="review-card__name">${escapeHtml(rawName)}</span>
              ${rawResult ? `<span class="review-card__result">${escapeHtml(rawResult)}</span>` : ""}
            </div>
          </div>
          ${item.level ? `<span class="level-badge">${escapeHtml(item.level)}</span>` : ""}
        </div>
      </article>`;
      })
      .join("");

    const inviteTitle = dict.reviews?.inviteTitle || "Studied with Liana?";
    const inviteText =
      dict.reviews?.inviteText || "Share your story — your review helps the next student take the first calm step.";
    const inviteCta = dict.reviews?.inviteCta || "Send your review →";

    const inviteCard = `
      <article class="review-card review-card--invite">
        <div class="review-card__invite-body">
          <h3 class="review-card__invite-title">${escapeHtml(inviteTitle)}</h3>
          <p class="review-card__invite-text">${escapeHtml(inviteText)}</p>
        </div>
        <a class="btn btn--outline btn--sm" href="mailto:hello@inside-languages.com?subject=Review%20Inside%20Languages">${escapeHtml(inviteCta)}</a>
      </article>`;

    grid.innerHTML = reviewCards + inviteCard;
  }

  function renderProgramLists(dict) {
    const map = [
      { id: "oneOnOne", data: dict.programs.cards.oneOnOne },
      { id: "club", data: dict.programs.cards.club },
      { id: "course", data: dict.programs.cards.course },
    ];

    map.forEach(({ id, data }) => {
      const metaEl = document.querySelector(`[data-program-meta="${id}"]`);
      if (metaEl) {
        metaEl.innerHTML = data.meta.map((m) => `<span class="meta-chip">${m}</span>`).join("");
      }
      const listEl = document.querySelector(`[data-program-list="${id}"]`);
      if (listEl) {
        listEl.innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join("");
      }
      const packsEl = document.querySelector(`[data-program-packs="${id}"]`);
      if (packsEl && Array.isArray(data.pricePacks)) {
        packsEl.innerHTML = data.pricePacks.map((p) => `<span class="price-pill">${escapeHtml(p)}</span>`).join("");
      }
    });
  }

  function renderWaitlist(dict) {
    if (!dict.waitlist || !dict.waitlist.cards) return;
    ["premium", "packs"].forEach((id) => {
      const card = dict.waitlist.cards[id];
      const listEl = document.querySelector(`[data-waitlist-list="${id}"]`);
      if (listEl && card && Array.isArray(card.bullets)) {
        listEl.innerHTML = card.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("");
      }
    });

    const levelSelect = document.getElementById("waitlist-level");
    if (levelSelect && dict.booking && dict.booking.form && dict.booking.form.levelOptions) {
      const currentVal = levelSelect.value || "B1";
      levelSelect.innerHTML = Object.entries(dict.booking.form.levelOptions)
        .map(([val, label]) => `<option value="${escapeHtml(val)}">${escapeHtml(label)}</option>`)
        .join("");
      levelSelect.value = currentVal;
    }
  }

  function renderPillars(dict) {
    const container = document.getElementById("pillars-grid");
    if (!container) return;
    container.innerHTML = dict.pillars.items
      .map(
        (item) => `
      <article class="pillar-card">
        <span class="pillar-card__num" aria-hidden="true">${item.num}</span>
        <h3 class="pillar-card__title">${item.title}</h3>
        <p class="pillar-card__text">${item.text}</p>
      </article>`
      )
      .join("");
  }

  function renderYouTubeSection(dict) {
    const drivingTagsEl = document.getElementById("video-tags-driving");
    if (drivingTagsEl && Array.isArray(dict.youtube.drivingTags)) {
      drivingTagsEl.innerHTML = dict.youtube.drivingTags.map((t) => `<span class="tag-pill">${t}</span>`).join("");
    }

    const thinkTagsEl = document.getElementById("video-tags-think");
    if (thinkTagsEl && Array.isArray(dict.youtube.thinkTags)) {
      thinkTagsEl.innerHTML = dict.youtube.thinkTags.map((t) => `<span class="tag-pill">${t}</span>`).join("");
    }

    const tagsEl = document.getElementById("video-tags");
    if (tagsEl && Array.isArray(dict.youtube.tags)) {
      tagsEl.innerHTML = dict.youtube.tags.map((t) => `<span class="tag-pill">${t}</span>`).join("");
    }

    const shortsEl = document.getElementById("shorts-list");
    if (shortsEl) {
      const badges = dict.youtube.shortBadges || {};
      shortsEl.innerHTML = CONFIG.youtube.shorts
        .map((short, idx) => {
          const badge = badges[short.badgeKey] || "YouTube Short · B1–B2";
          const cardCls = short.isNew ? "short-card short-card--new" : "short-card";
          return `
        <a class="${cardCls}" href="${short.url}" target="_blank" rel="noopener noreferrer">
          <div>
            <span class="short-card__badge">${badge}</span>
            <h4 class="short-card__title">«${short.expression}»</h4>
            <p class="short-card__sub">${dict.youtube.shortsSub[idx] || ""}</p>
          </div>
          <span class="short-card__arrow" aria-hidden="true">↗</span>
        </a>`;
        })
        .join("");
    }
  }

  function renderCredentials(dict) {
    const container = document.getElementById("credentials-grid");
    if (!container) return;
    container.innerHTML = dict.about.creds
      .map(
        (c) => `
      <div class="credential-box">
        <strong>${c.title}</strong>
        <span>${c.sub}</span>
      </div>`
      )
      .join("");
  }

  function renderBookingSteps(dict) {
    const container = document.getElementById("booking-steps");
    if (!container) return;
    container.innerHTML = dict.booking.steps
      .map(
        (s, idx) => `
      <li>
        <span class="booking-steps__num" aria-hidden="true">${idx + 1}</span>
        <div>
          <strong>${s.title}</strong>
          <span>${s.desc}</span>
        </div>
      </li>`
      )
      .join("");
  }

  function renderSelectOptions(dict) {
    const programSelect = document.getElementById("booking-program");
    if (programSelect) {
      const currentVal = programSelect.value || "1-on-1";
      programSelect.innerHTML = Object.entries(dict.booking.form.programOptions)
        .map(([val, label]) => `<option value="${val}">${label}</option>`)
        .join("");
      programSelect.value = currentVal;
    }

    const levelSelect = document.getElementById("booking-level");
    if (levelSelect) {
      const currentVal = levelSelect.value || "B1";
      levelSelect.innerHTML = Object.entries(dict.booking.form.levelOptions)
        .map(([val, label]) => `<option value="${val}">${label}</option>`)
        .join("");
      levelSelect.value = currentVal;
    }
  }

  function renderFaq(dict) {
    const container = document.getElementById("faq-list");
    if (!container) return;
    container.innerHTML = dict.faq.items
      .map(
        (item, idx) => `
      <details class="faq-item"${idx === 0 ? " open" : ""}>
        <summary>${item.q}</summary>
        <div class="faq-item__body">${item.a}</div>
      </details>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------
     2. Hero Phrase Card & Interactive Context Lab
  ------------------------------------------------------------------ */
  function renderHeroPhrase() {
    const item = PHRASES[state.heroPhraseIdx];
    const esEl = document.getElementById("hero-phrase-es");
    const meaningEl = document.getElementById("hero-phrase-meaning");
    if (esEl) esEl.textContent = `«${item.shortPhrase}»`;
    if (meaningEl) meaningEl.textContent = item.meaning[state.lang];
  }

  function renderBreakdown(phraseId) {
    const item = PHRASES.find((p) => p.id === phraseId) || PHRASES[0];
    state.activePhraseId = item.id;

    document.querySelectorAll("[data-phrase-id]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-phrase-id") === item.id));
    });

    const phraseEl = document.getElementById("breakdown-phrase");
    const meaningEl = document.getElementById("breakdown-meaning");
    const grammarEl = document.getElementById("breakdown-grammar");
    const exEsEl = document.getElementById("breakdown-example-es");
    const exTrEl = document.getElementById("breakdown-example-trans");

    if (phraseEl) phraseEl.textContent = `«${item.phrase}»`;
    if (meaningEl) meaningEl.textContent = item.meaning[state.lang];
    if (grammarEl) grammarEl.textContent = item.grammar[state.lang];
    if (exEsEl) exEsEl.textContent = `“${item.exampleEs}”`;
    if (exTrEl) exTrEl.textContent = item.exampleTrans[state.lang];
  }

  /* ------------------------------------------------------------------
     3. Wire Up Config Links (YouTube + Editable Social Placeholders)
  ------------------------------------------------------------------ */
  function hydrateConfigLinks() {
    document.querySelectorAll("[data-youtube-channel]").forEach((a) => {
      a.setAttribute("href", CONFIG.youtube.channelUrl);
    });

    const tg = CONFIG.socials.telegram;
    const ig = CONFIG.socials.instagram;
    const em = CONFIG.socials.email;

    document.querySelectorAll("[data-social='telegram']").forEach((a) => {
      a.setAttribute("href", tg.url);
    });
    document.querySelectorAll("[data-social='instagram']").forEach((a) => {
      a.setAttribute("href", ig.url);
    });
    document.querySelectorAll("[data-social='email']").forEach((a) => {
      a.setAttribute("href", em.url);
    });
  }

  /* ------------------------------------------------------------------
     4. Click-to-Play YouTube Embeds (Fast initial load, privacy-enhanced)
  ------------------------------------------------------------------ */
  function initVideoPlayer() {
    const players = document.querySelectorAll(".video-player[data-video-id]");
    players.forEach((player) => {
      const videoId = player.getAttribute("data-video-id") || CONFIG.youtube.featuredVideoId;
      const videoTitle = player.getAttribute("data-video-title") || "Inside Languages — Everyday Spanish Lesson";

      const loadIframe = () => {
        trackEvent("youtube_lesson_play", { video_id: videoId });
        player.innerHTML = `<iframe
          src="https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0"
          title="${videoTitle}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen></iframe>`;
      };

      player.addEventListener("click", loadIframe, { once: true });
      player.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          loadIframe();
        }
      });
    });
  }

  /* ------------------------------------------------------------------
     5. Program Selection & Booking Form Handling
  ------------------------------------------------------------------ */
  function initBookingFlow() {
    // Clicking any program CTA scrolls to #book and pre-selects that program
    document.querySelectorAll("[data-select-program]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const program = btn.getAttribute("data-select-program");
        trackEvent("program_select", { program: program || "unknown", language: state.lang });
        const select = document.getElementById("booking-program");
        if (select && program) {
          select.value = program;
        }
        const target = document.getElementById("book");
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
          setTimeout(() => {
            const nameInput = document.getElementById("booking-name");
            if (nameInput) nameInput.focus();
          }, 450);
        }
      });
    });

    const form = document.getElementById("booking-form");
    const feedback = document.getElementById("booking-feedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('button[type="submit"]');
      const formData = new FormData(form);
      if (!formData.has("form-name")) {
        formData.set("form-name", form.getAttribute("name") || "intro-call");
      }

      if (submitBtn) submitBtn.disabled = true;
      feedback.classList.remove("is-visible", "is-error");

      const dict = I18N[state.lang].booking.form;
      const titleEl = feedback.querySelector("strong");
      const bodyEl = feedback.querySelector("span");

      const host = window.location.hostname;
      const isStaticPreview =
        ["localhost", "127.0.0.1", ""].includes(host) || host.endsWith(".github.io");
      const isCloudflareHost =
        host === "inside-languages.com" ||
        host === "www.inside-languages.com" ||
        host.endsWith(".workers.dev");

      try {
        if (CONFIG.formEndpoint) {
          const res = await fetch(CONFIG.formEndpoint, {
            method: "POST",
            body: formData,
            headers: { Accept: "application/json" },
          });
          if (!res.ok) throw new Error("Form endpoint error");
        } else if (isCloudflareHost) {
          const payload = {
            name: String(formData.get("name") || "").trim(),
            contact: String(formData.get("contact") || "").trim(),
            program: String(formData.get("program") || "").trim(),
            level: String(formData.get("level") || "").trim(),
            goal: String(formData.get("goal") || "").trim(),
            botField: String(formData.get("bot-field") || "").trim(),
            privacyAccepted: Boolean(formData.get("privacyConsent")),
            lang: state.lang,
          };
          const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload),
          });
          if (!res.ok) throw new Error("Contact API error");
        } else if (!isStaticPreview) {
          // Netlify Forms requires application/x-www-form-urlencoded (NOT JSON)
          const res = await fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(formData).toString(),
          });
          if (!res.ok) throw new Error("Netlify Forms submission error");
        }

        if (titleEl) titleEl.textContent = dict.successTitle;
        if (bodyEl) bodyEl.textContent = dict.successBody;
        feedback.classList.add("is-visible");
        feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
        trackEvent("booking_form_submit", {
          program: String(formData.get("program") || ""),
          level: String(formData.get("level") || ""),
          language: state.lang,
        });
        form.reset();
      } catch (_) {
        feedback.classList.add("is-visible", "is-error");
        if (titleEl) titleEl.textContent = dict.errorTitle;
        if (bodyEl) bodyEl.textContent = dict.errorBody;
        feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  /* ------------------------------------------------------------------
     5b. Waitlist Interest Buttons & Submission Handling
  ------------------------------------------------------------------ */
  function initWaitlistForm() {
    const form = document.getElementById("waitlist-form");
    const feedback = document.getElementById("waitlist-feedback");
    if (!form || !feedback) return;

    document.querySelectorAll("[data-waitlist-interest]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const product = btn.getAttribute("data-waitlist-interest");
        const checkbox = form.querySelector(`input[name="interests"][value="${product}"]`);
        if (checkbox) checkbox.checked = true;
        trackEvent("waitlist_interest_click", { product: product || "unknown" });
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        form.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "center" });
        setTimeout(() => {
          const nameInput = document.getElementById("waitlist-name");
          if (nameInput) nameInput.focus();
        }, 450);
      });
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const dict = (I18N[state.lang] && I18N[state.lang].waitlist && I18N[state.lang].waitlist.form) || I18N.en.waitlist.form;
      const titleEl = feedback.querySelector("strong");
      const bodyEl = feedback.querySelector("span");
      const submitBtn = form.querySelector('button[type="submit"]');

      feedback.classList.remove("is-visible", "is-error");

      if (!form.reportValidity()) return;

      const formData = new FormData(form);
      const interests = formData.getAll("interests").map((v) => String(v).trim()).filter(Boolean);
      if (interests.length === 0) {
        feedback.classList.add("is-visible", "is-error");
        if (titleEl) titleEl.textContent = dict.interestsError;
        if (bodyEl) bodyEl.textContent = "";
        const firstBox = form.querySelector('input[name="interests"]');
        if (firstBox) firstBox.focus();
        return;
      }

      const email = String(formData.get("email") || "").trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        const emailInput = document.getElementById("waitlist-email");
        if (emailInput) emailInput.focus();
        feedback.classList.add("is-visible", "is-error");
        if (titleEl) titleEl.textContent = dict.errorTitle;
        if (bodyEl) bodyEl.textContent = dict.errorBody;
        return;
      }

      const payload = {
        name: String(formData.get("name") || "").trim(),
        email,
        interests,
        level: String(formData.get("level") || "").trim(),
        message: String(formData.get("message") || "").trim(),
        botField: String(formData.get("bot-field") || "").trim(),
        consent: Boolean(formData.get("waitlistConsent")),
        lang: state.lang,
      };

      const host = window.location.hostname;
      const isCloudflareHost =
        host === "inside-languages.com" ||
        host === "www.inside-languages.com" ||
        host.endsWith(".workers.dev");

      if (submitBtn) submitBtn.disabled = true;

      try {
        if (isCloudflareHost) {
          const res = await fetch("/api/waitlist", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload),
          });
          if (!res.ok) throw new Error("Waitlist API error");
        }

        if (titleEl) titleEl.textContent = dict.successTitle;
        if (bodyEl) bodyEl.textContent = dict.successBody;
        feedback.classList.add("is-visible");
        feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
        trackEvent("waitlist_join", {
          interests: interests.join(","),
          language: state.lang,
        });
        form.reset();
      } catch (_) {
        feedback.classList.add("is-visible", "is-error");
        if (titleEl) titleEl.textContent = dict.errorTitle;
        if (bodyEl) bodyEl.textContent = dict.errorBody;
        feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  /* ------------------------------------------------------------------
     6. Navigation, Header Scroll Shadow & Scroll Reveals
  ------------------------------------------------------------------ */
  function initChrome() {
    const header = document.getElementById("site-header");
    const menuBtn = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    window.addEventListener(
      "scroll",
      () => {
        if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
      },
      { passive: true }
    );

    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", () => {
        const open = navLinks.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });

      navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Ensure clicking the header/footer logo always returns cleanly to the very top
    document.querySelectorAll('a.brand[href="#top"]').forEach((logoLink) => {
      logoLink.addEventListener("click", (e) => {
        e.preventDefault();
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
        if (window.location.hash) {
          history.replaceState(null, "", window.location.pathname + window.location.search);
        }
        if (navLinks && menuBtn) {
          navLinks.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
        }
      });
    });

    // Scroll reveal
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    } else {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* ------------------------------------------------------------------
     Boot
  ------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateConfigLinks();
    initAnalytics();
    initChrome();
    initVideoPlayer();
    initAboutBrandVideo();
    initBookingFlow();
    initWaitlistForm();

    // Language switcher events (buttons on single-URL pages + crawlable links on /, /ru/, /es/)
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-lang-btn");
        applyLanguage(nextLang);
        trackEvent("language_switch", { language: nextLang });
      });
    });

    document.querySelectorAll("[data-lang-link]").forEach((link) => {
      link.addEventListener("click", () => {
        const nextLang = link.getAttribute("data-lang-link");
        if (nextLang) {
          localStorage.setItem("il_lang", nextLang);
          trackEvent("language_switch", { language: nextLang, mode: "route" });
        }
      });
    });

    // Hero phrase auto-rotator + manual cycler with calm editorial cross-transition
    const phraseCard = document.getElementById("hero-phrase-card") || document.querySelector(".phrase-pill-card");
    const nextBtn = document.getElementById("hero-phrase-next");
    const toggleBtn = document.getElementById("hero-phrase-toggle");
    if (nextBtn) {
      let swapTimer = null;
      let autoTimer = null;
      let isHovering = false;
      let isFocused = false;
      const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      let userPaused = reducedMotionQuery.matches;

      const PAUSE_SVG =
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>';
      const PLAY_SVG =
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="7 5 19 12 7 19 7 5" /></svg>';

      const toggleLabels = {
        en: { pause: "Pause automatic expressions", play: "Resume automatic expressions" },
        ru: { pause: "Приостановить смену выражений", play: "Возобновить смену выражений" },
        es: { pause: "Pausar cambio automático", play: "Reanudar cambio automático" },
      };

      const syncToggleUi = () => {
        if (!toggleBtn) return;
        const labels = toggleLabels[state.lang] || toggleLabels.en;
        const label = userPaused ? labels.play : labels.pause;
        toggleBtn.setAttribute("aria-label", label);
        toggleBtn.setAttribute("title", label);
        toggleBtn.innerHTML = userPaused ? PLAY_SVG : PAUSE_SVG;
      };

      const advanceHeroPhrase = () => {
        state.heroPhraseIdx = (state.heroPhraseIdx + 1) % PHRASES.length;
        const esEl = document.getElementById("hero-phrase-es");
        const meanEl = document.getElementById("hero-phrase-meaning");
        if (reducedMotionQuery.matches || !esEl || !meanEl) {
          renderHeroPhrase();
          return;
        }
        if (swapTimer) clearTimeout(swapTimer);
        esEl.classList.add("is-swapping");
        meanEl.classList.add("is-swapping");
        swapTimer = setTimeout(() => {
          renderHeroPhrase();
          esEl.classList.remove("is-swapping");
          meanEl.classList.remove("is-swapping");
        }, 160);
      };

      const startAutoRotate = () => {
        if (autoTimer) clearInterval(autoTimer);
        if (userPaused || reducedMotionQuery.matches) return;
        autoTimer = setInterval(() => {
          if (userPaused || isHovering || isFocused || document.hidden || reducedMotionQuery.matches) return;
          advanceHeroPhrase();
        }, 5500);
      };

      nextBtn.addEventListener("click", () => {
        advanceHeroPhrase();
        startAutoRotate();
      });

      if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
          userPaused = !userPaused;
          syncToggleUi();
          if (userPaused) {
            if (autoTimer) clearInterval(autoTimer);
          } else {
            startAutoRotate();
          }
        });
      }

      if (phraseCard) {
        phraseCard.addEventListener("mouseenter", () => {
          isHovering = true;
        });
        phraseCard.addEventListener("mouseleave", () => {
          isHovering = false;
        });
        phraseCard.addEventListener("focusin", () => {
          isFocused = true;
        });
        phraseCard.addEventListener("focusout", (e) => {
          if (!phraseCard.contains(e.relatedTarget)) isFocused = false;
        });
      }

      document.addEventListener("visibilitychange", () => {
        if (!document.hidden && !userPaused) startAutoRotate();
      });

      syncToggleUi();
      startAutoRotate();
    }

    // Context Lab clickable Spanish phrases
    document.querySelectorAll("[data-phrase-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-phrase-id");
        renderBreakdown(id);
        trackEvent("phrase_inspect", { phrase_id: id, language: state.lang });
      });
    });

    // Keep legal links in sync with the active language query parameter when switching languages
    document.querySelectorAll("a.footer-legal__link[href^='/legal/'], a[data-legal-href]").forEach((a) => {
      a.addEventListener("click", () => {
        localStorage.setItem("il_lang", state.lang);
      });
    });

    applyLanguage(state.lang);
  });
})();
