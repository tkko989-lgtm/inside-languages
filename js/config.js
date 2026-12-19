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
    videos: [
      {
        id: "Pxc5zT5t38k",
        key: "driving",
        url: "https://www.youtube.com/watch?v=Pxc5zT5t38k",
        phraseSheetUrl: "https://drive.google.com/file/d/1nUmrRJ0acaKHKIqKCKGVNdzbzXpGfMuW/view?usp=sharing",
      },
      {
        id: "l_4Qw5Oyvog",
        key: "productivity",
        url: "https://www.youtube.com/watch?v=l_4Qw5Oyvog",
        lessonUrl: "/lessons/productividad-y-descanso/",
      },
    ],
    shorts: [
      {
        id: "3z5MbllyxPQ",
        expression: "¡Frena! ¡Acelera!",
        badgeKey: "newDriving",
        url: "https://www.youtube.com/shorts/3z5MbllyxPQ",
        isNew: true,
      },
      {
        id: "vleFQgq9hLg",
        expression: "Cambio de dirección vs. sentido",
        badgeKey: "driving",
        url: "https://www.youtube.com/shorts/vleFQgq9hLg",
      },
      {
        id: "zPWmWq66ewQ",
        expression: "Cuando puedas, gira a la derecha",
        badgeKey: "drivingSubj",
        url: "https://www.youtube.com/shorts/zPWmWq66ewQ",
      },
      {
        id: "SVlwf4oaSRY",
        expression: "Bajar el ritmo",
        badgeKey: "b1b2",
        url: "https://www.youtube.com/shorts/SVlwf4oaSRY",
      },
      {
        id: "elJh61AugtY",
        expression: "Tener algo claro",
        badgeKey: "b1b2",
        url: "https://www.youtube.com/shorts/elJh61AugtY",
      },
      {
        id: "cEze8f-yybk",
        expression: "Darle vueltas a algo",
        badgeKey: "b1b2",
        url: "https://www.youtube.com/shorts/cEze8f-yybk",
      },
    ],
  },

  // Contact & social links — Instagram & Email live; replace Telegram when Liana's handle is ready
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
      url: "https://www.instagram.com/insidelanguages/",
      isPlaceholder: false,
    },
    email: {
      label: "Email",
      address: "hello@inside-languages.com",
      url: "mailto:hello@inside-languages.com",
      isPlaceholder: false,
    },
  },

  // Legal & Company Details (Netherlands / EU — update once to hydrate all 4 legal pages in EN / RU / ES)
  legal: {
    companyName: "[Legal Company Name — Inside Languages]",
    tradeName: "Inside Languages",
    kvkNumber: "[KvK Number — Netherlands]",
    btwNumber: "[BTW / VAT ID — or KOR exempt]",
    address: "[Registered Business Address, Netherlands]",
    country: "The Netherlands",
    email: "hello@inside-languages.com",
    lastUpdated: "2026-12-17",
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

  // Real Student Reviews (add one by one as students send feedback)
  // RULE: Only publish real reviews shared with the student's permission. No placeholder quotes.
  // Fields:
  //   name   — e.g. "Anna K." (initials shown in avatar circle)
  //   level  — optional, e.g. "A2 → B1"
  //   rating — optional integer 1–5 (shown as ★ only when provided)
  //   result — optional localized outcome { en, ru, es }
  //   text   — required localized quote { en, ru, es }
  // Example entry:
  // {
  //   name: "Anna K.",
  //   level: "A2 → B1",
  //   rating: 5,
  //   result: { en: "Booked a doctor's appointment on her own", ru: "Сама записалась на приём (cita)", es: "Pidió cita médica sola" },
  //   text: { en: "...", ru: "...", es: "..." }
  // }
  reviews: [
    {
      name: "Test User",
      level: "A2 → B1",
      rating: 5,
      result: {
        en: "TEMPORARY QA ENTRY — DELETE BEFORE COMMIT",
        ru: "ВРЕМЕННЫЙ ТЕСТОВЫЙ ОТЗЫВ — УДАЛИТЬ ПЕРЕД КОММИТОМ",
        es: "RESEÑA DE PRUEBA TEMPORAL — BORRAR ANTES DEL COMMIT",
      },
      text: {
        en: "TEMPORARY QA TEST REVIEW to verify avatar, stars, badge, quote escaping <b>safe</b>, and grid spacing alongside the invitation card.",
        ru: "ВРЕМЕННЫЙ ТЕСТОВЫЙ ОТЗЫВ для проверки аватара, звёзд, уровня и сетки рядом с карточкой приглашения.",
        es: "RESEÑA DE PRUEBA TEMPORAL para verificar avatar, estrellas, nivel y cuadrícula junto a la tarjeta de invitación.",
      },
    },
  ],

  // Google Analytics 4 (GA4) — active with EU Consent Mode v2
  analytics: {
    gaMeasurementId: "G-CWRDSS1QDK",
  },

  // Optional: external form endpoint (leave empty to use Cloudflare Worker /api/contact)
  formEndpoint: "",
};
