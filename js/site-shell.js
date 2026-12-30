/**
 * Inside Languages — Shared Shell for Interactive Subpages (/trainer/, /lessons/...)
 * Build: 2026-12-30c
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
      method: "Method",
      practice: "Practice",
      trainer: "Verb Trainer",
      videos: "Videos",
      lesson: "Video Lesson",
      lessons: "Watch Liana",
      programs: "Programs",
      about: "About",
      faq: "FAQ",
      cta: "Book Intro Call",
      tagline: "Everyday Spanish — in a warm space, with a clear system and real results.",
      rights: "© 2025–2026 Inside Languages. All rights reserved.",
      euLabel: "Legal & Privacy (Netherlands / EU):",
      legalNotice: "Legal Notice",
      privacy: "Privacy Policy",
      cookies: "Cookie Policy",
      terms: "Terms & Conditions",
      cookieSettings: "Cookie Settings",
      cookiesTitle: "Privacy & analytics cookies",
      cookiesText: "No tracking scripts load unless you accept. Optional Google Analytics helps us improve lessons (no ad trackers).",
      cookiesEssential: "Essential only",
      cookiesAccept: "Accept analytics",
    },
    ru: {
      home: "Главная",
      method: "Методика",
      practice: "Практика",
      trainer: "Тренажёр глаголов",
      videos: "Видеоуроки",
      lesson: "Интерактивный урок",
      lessons: "Видеоуроки",
      programs: "Программы",
      about: "О Лиане",
      faq: "Вопросы",
      cta: "Записаться",
      tagline: "Испанский — в тёплой атмосфере, с ясной системой и настоящими результатами.",
      rights: "© 2025–2026 Inside Languages. Все права защищены.",
      euLabel: "Правовая информация (Нидерланды / ЕС):",
      legalNotice: "Правовая информация",
      privacy: "Конфиденциальность",
      cookies: "Политика cookie",
      terms: "Общие условия",
      cookieSettings: "Настройки cookie",
      cookiesTitle: "Конфиденциальность и файлы cookie",
      cookiesText: "Аналитика не загружается без твоего согласия. Необязательный Google Analytics помогает улучшать уроки (без рекламы).",
      cookiesEssential: "Только необходимые",
      cookiesAccept: "Принять аналитику",
    },
    es: {
      home: "Inicio",
      method: "Método",
      practice: "Práctica",
      trainer: "Entrenador",
      videos: "Vídeos",
      lesson: "Videolección",
      lessons: "Ver a Liana",
      programs: "Programas",
      about: "Sobre mí",
      faq: "Preguntas",
      cta: "Reservar cita",
      tagline: "Español real — en un ambiente cercano, con un sistema claro y resultados reales.",
      rights: "© 2025–2026 Inside Languages. Todos los derechos reservados.",
      euLabel: "Información legal (Países Bajos / UE):",
      legalNotice: "Aviso Legal",
      privacy: "Política de Privacidad",
      cookies: "Política de Cookies",
      terms: "Condiciones Generales",
      cookieSettings: "Configurar cookies",
      cookiesTitle: "Privacidad y cookies de analítica",
      cookiesText: "No cargamos analítica sin tu consentimiento. Google Analytics es opcional y ayuda a mejorar las lecciones (sin publicidad).",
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
      window.dispatchEvent(new CustomEvent("il-consent-changed", { detail: { choice } }));
    };

    window.IL_OPEN_COOKIE_SETTINGS = () => {
      if (banner) banner.hidden = false;
    };

    if (banner && !savedConsent) banner.hidden = false;
    if (acceptBtn) acceptBtn.addEventListener("click", () => setConsent("granted"));
    if (declineBtn) declineBtn.addEventListener("click", () => setConsent("denied"));

    document.querySelectorAll("[data-open-cookies]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (banner) banner.hidden = false;
      });
    });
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

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-lang-btn");
        if (nextLang && window.history && typeof window.history.replaceState === "function") {
          const url = new URL(window.location.href);
          if (url.searchParams.has("lang")) {
            url.searchParams.set("lang", nextLang);
            window.history.replaceState(null, "", url.pathname + url.search + url.hash);
          }
        }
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
