/**
 * Inside Languages — Easy Site Configuration
 * ------------------------------------------
 * Update Liana's contact details, social links, and booking settings here.
 * Every button and link on the website automatically uses these values.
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

  // Placeholders — replace with Liana's real links whenever ready
  socials: {
    telegram: {
      label: "Telegram",
      handle: "@insidelanguages_placeholder",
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
      isPlaceholder: true,
    },
  },

  // Google Analytics 4 (GA4) — paste your Measurement ID (e.g. "G-XXXXXXXXXX") to enable GA4 + EU Consent Mode v2
  analytics: {
    gaMeasurementId: "",
  },

  // Optional: paste a Formspree / Web3Forms endpoint here to receive booking forms directly by email
  formEndpoint: "",
};
