/**
 * Inside Languages — Shared Shell for Interactive Subpages (/trainer/, /lessons/...)
 * Provides:
 * - GA4 + EU Consent Mode v2 cookie banner
 * - Mobile header menu & logo scroll behavior
 * - Trilingual language state (EN / RU / ES) synced with localStorage
 * - Shared personal vocabulary bank ("Mi vocabulario") in localStorage
 */
(() => {
  const CONFIG = window.INSIDE_LANGUAGES_CONFIG || {};
  const VOCAB_KEY = "il_my_vocab_v1";

  const SHELL_TEXT = {
    en: {
      home: "Home",
      trainer: "Verb Trainer",
      lesson: "Video Lesson",
      programs: "Programs",
      cta: "Book Intro Call",
      tagline: "Everyday Spanish — in a warm space, with a clear system and real results.",
      rights: "© 2025–2026 Inside Languages. All rights reserved.",
      euLabel: "For EU residents (para residentes de la UE):",
      legalSoon: "document coming soon — contact hello@inside-languages.com for details.",
      cookiesTitle: "Privacy & analytics cookies",
      cookiesText: "We use optional Google Analytics cookies to understand which lessons help visitors most. No advertising trackers.",
      cookiesEssential: "Essential only",
      cookiesAccept: "Accept analytics",
    },
    ru: {
      home: "Главная",
      trainer: "Тренажёр глаголов",
      lesson: "Видеоурок",
      programs: "Программы",
      cta: "Записаться",
      tagline: "Живой испанский — в тёплой атмосфере, с ясной системой и настоящими результатами.",
      rights: "© 2025–2026 Inside Languages. Все права защищены.",
      euLabel: "Для клиентов из ЕС (para residentes de la UE):",
      legalSoon: "— документ скоро будет опубликован. По вопросам: hello@inside-languages.com.",
      cookiesTitle: "Конфиденциальность и файлы cookie",
      cookiesText: "Мы используем необязательные cookie Google Analytics, чтобы понимать, какие материалы полезнее всего. Без рекламных трекеров.",
      cookiesEssential: "Только необходимые",
      cookiesAccept: "Принять аналитику",
    },
    es: {
      home: "Inicio",
      trainer: "Entrenador",
      lesson: "Videolección",
      programs: "Programas",
      cta: "Reservar cita",
      tagline: "Español real — en un ambiente cercano, con un sistema claro y resultados reales.",
      rights: "© 2025–2026 Inside Languages. Todos los derechos reservados.",
      euLabel: "Para residentes de la UE:",
      legalSoon: "— documento próximamente disponible. Consultas: hello@inside-languages.com.",
      cookiesTitle: "Privacidad y cookies de analítica",
      cookiesText: "Usamos cookies opcionales de Google Analytics para saber qué lecciones ayudan más. Sin rastreadores publicitarios.",
      cookiesEssential: "Solo esenciales",
      cookiesAccept: "Aceptar analítica",
    },
  };

  function getInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const q = (params.get("lang") || "").toLowerCase();
    if (["en", "ru", "es"].includes(q)) return q;
    const saved = localStorage.getItem("il_lang");
    if (["en", "ru", "es"].includes(saved)) return saved;
    return CONFIG.defaultLanguage || "en";
  }

  let currentLang = getInitialLang();
  const langListeners = [];

  function trackEvent(eventName, params = {}) {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    }
  }

  function initAnalytics() {
    const measurementId = (CONFIG.analytics?.gaMeasurementId || "").trim();
    if (!measurementId) return;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };

    const savedConsent = localStorage.getItem("il_analytics_consent");
    const analyticsState = savedConsent === "granted" ? "granted" : "denied";

    window.gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: analyticsState,
      wait_for_update: 500,
    });
    window.gtag("js", new Date());
    window.gtag("config", measurementId, { anonymize_ip: true });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);

    const banner = document.getElementById("cookie-banner");
    const acceptBtn = document.getElementById("cookie-accept");
    const declineBtn = document.getElementById("cookie-decline");

    const setConsent = (choice) => {
      localStorage.setItem("il_analytics_consent", choice);
      window.gtag("consent", "update", { analytics_storage: choice });
      if (banner) banner.hidden = true;
    };

    if (banner && !savedConsent) banner.hidden = false;
    if (acceptBtn) acceptBtn.addEventListener("click", () => setConsent("granted"));
    if (declineBtn) declineBtn.addEventListener("click", () => setConsent("denied"));
  }

  function applyShellLanguage(lang) {
    if (!SHELL_TEXT[lang]) return;
    currentLang = lang;
    localStorage.setItem("il_lang", lang);
    document.documentElement.lang = lang;

    const t = SHELL_TEXT[lang];
    const homeHref = lang === "en" ? "/" : `/${lang}/`;
    document.querySelectorAll("[data-home-link]").forEach((el) => {
      const hash = el.getAttribute("data-home-hash") || "";
      el.setAttribute("href", homeHref + hash);
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang-btn") === lang));
    });

    document.querySelectorAll("[data-shell-i18n]").forEach((el) => {
      const key = el.getAttribute("data-shell-i18n");
      if (t[key]) el.textContent = t[key];
    });

    langListeners.forEach((fn) => fn(lang));
  }

  function loadVocab() {
    try {
      const parsed = JSON.parse(localStorage.getItem(VOCAB_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveVocab(list) {
    localStorage.setItem(VOCAB_KEY, JSON.stringify(list));
  }

  function toggleVocabItem(item) {
    const list = loadVocab();
    const idx = list.findIndex((x) => x.id === item.id);
    let saved = false;
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      list.unshift(item);
      saved = true;
    }
    saveVocab(list);
    return { saved, list };
  }

  function hasVocabItem(id) {
    return loadVocab().some((x) => x.id === id);
  }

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
      navLinks.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          navLinks.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    const legalNotice = document.getElementById("legal-notice");
    document.querySelectorAll("[data-legal-doc]").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const docName = link.getAttribute("data-legal-doc") || "";
        const banner = document.getElementById("cookie-banner");
        if (docName === "Política de Cookies" && CONFIG.analytics?.gaMeasurementId && banner) {
          banner.hidden = false;
          return;
        }
        if (legalNotice) {
          legalNotice.textContent = `${docName} ${SHELL_TEXT[currentLang].legalSoon}`;
        }
      });
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-lang-btn");
        applyShellLanguage(nextLang);
        trackEvent("language_switch", { language: nextLang, page: window.location.pathname });
      });
    });
  }

  window.IL_SHELL = {
    getLang: () => currentLang,
    onLangChange: (fn) => langListeners.push(fn),
    trackEvent,
    loadVocab,
    saveVocab,
    toggleVocabItem,
    hasVocabItem,
  };

  document.addEventListener("DOMContentLoaded", () => {
    initAnalytics();
    initChrome();
    applyShellLanguage(currentLang);
  });
})();
