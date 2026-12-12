/**
 * Inside Languages — Easy Site Configuration
 * ------------------------------------------
 * Update Liana's contact details, portrait photo, student reviews, and analytics here.
 * Every page (/, /ru/, /es/, /trainer/, /lessons/...) automatically uses these values.
 */
window.INSIDE_LANGUAGES_CONFIG = {
  brandName: "Inside Languages",
  teacherName: {
    en: "Liana",
    ru: "Лиана",
    es: "Liana",
  },
  defaultLanguage: "en", // "en" | "ru" | "es"

  // Real YouTube channel (already connected!)
  youtube: {
    channelUrl: "https://www.youtube.com/@InsideLanguages",
    handle: "@InsideLanguages",
    featuredVideoId: "l_4Qw5Oyvog",
    shorts: [
      {
        id: "SVlwf4oaSRY",
        expression: "Bajar el ritmo",
        url: "https://www.youtube.com/shorts/SVlwf4oaSRY",
      },
      {
        id: "elJh61AugtY",
        expression: "Tener algo claro",
        url: "https://www.youtube.com/shorts/elJh61AugtY",
      },
      {
        id: "cEze8f-yybk",
        expression: "Darle vueltas a algo",
        url: "https://www.youtube.com/shorts/cEze8f-yybk",
      },
    ],
  },

  // Contact & social links — replace Telegram and Instagram when Liana's final handles are ready
  socials: {
    telegram: {
      label: "Telegram",
      handle: "@insidelanguages",
      url: "https://t.me/insidelanguages",
      isPlaceholder: true,
    },
    instagram: {
      label: "Instagram",
      handle: "@insidelanguages",
      url: "https://instagram.com/insidelanguages",
      isPlaceholder: true,
    },
    email: {
      label: "Email",
      address: "hello@inside-languages.com",
      url: "mailto:hello@inside-languages.com",
      isPlaceholder: false,
    },
  },

  // Teacher Portrait Photo (Step 3 plug-and-play)
  // Drop Liana's photo at /assets/liana-portrait.jpg and set enabled: true
  teacherPortrait: {
    enabled: false,
    src: "/assets/liana-portrait.jpg",
    alt: {
      en: "Liana — Linguist and Spanish teacher at Inside Languages",
      ru: "Лиана — лингвист и преподаватель испанского Inside Languages",
      es: "Liana — Lingüista y profesora de español en Inside Languages",
    },
  },

  // Real Student Reviews (Step 3 plug-and-play)
  // Add 3–5 verified student quotes below and the Student Voices section appears automatically.
  // Example entry:
  // {
  //   name: "Anna K.",
  //   level: "A2 → B1",
  //   result: { en: "Booked a doctor's appointment on her own", ru: "Сама записалась на приём (cita)", es: "Pidió cita médica sola" },
  //   text: { en: "...", ru: "...", es: "..." }
  // }
  reviews: [],

  // Google Analytics 4 (GA4) — active with EU Consent Mode v2
  analytics: {
    gaMeasurementId: "G-CWRDSS1QDK",
  },

  // Optional: external form endpoint (leave empty to use Cloudflare Worker /api/contact)
  formEndpoint: "",
};
