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
    featuredVideoId: "HiUapmgAolk",
    videos: [
      {
        id: "HiUapmgAolk",
        key: "driving4k",
        url: "https://www.youtube.com/watch?v=HiUapmgAolk",
        guideUrl: "/videos/driving-in-spain/",
        phraseSheetUrl: "https://drive.google.com/file/d/1nUmrRJ0acaKHKIqKCKGVNdzbzXpGfMuW/view?usp=sharing",
      },
      {
        id: "kxv_lCVvhDU",
        key: "thinkEp1",
        url: "https://www.youtube.com/watch?v=kxv_lCVvhDU",
        guideUrl: "/videos/think-in-spanish-motherhood-rest/",
      },
      {
        id: "l_4Qw5Oyvog",
        key: "productivity",
        url: "https://www.youtube.com/watch?v=l_4Qw5Oyvog",
        lessonUrl: "/lessons/productividad-y-descanso/",
        guideUrl: "/lessons/productividad-y-descanso/",
      },
      {
        id: "Pxc5zT5t38k",
        key: "driving",
        url: "https://www.youtube.com/watch?v=Pxc5zT5t38k",
        guideUrl: "/videos/driving-in-spain/#original-edition",
        phraseSheetUrl: "https://drive.google.com/file/d/1nUmrRJ0acaKHKIqKCKGVNdzbzXpGfMuW/view?usp=sharing",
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

  // Real Student Reviews — starts with Liana's 3 real anonymized student reactions (EU Omnibus/ACM compliant: zero fake names or scores).
  // Named student reviews can be added or swapped in one by one with each student's permission.
  // Fields:
  //   avatar — optional symbol (defaults to initials of name)
  //   name   — string or localized { en, ru, es }
  //   level  — optional, e.g. "A2 → B1"
  //   rating — optional integer 1–5 (shown as ★ only when a real student provided one)
  //   result — optional localized outcome { en, ru, es }
  //   text   — required localized quote { en, ru, es }
  reviews: [
    {
      avatar: "“",
      name: { en: "Student in Spain", ru: "Ученица в Испании", es: "Alumna en España" },
      level: "A1–A2",
      result: {
        en: "Booked a doctor's cita on her own",
        ru: "Сама взяла ситу в больнице по телефону",
        es: "Pidió cita médica sola por teléfono",
      },
      text: {
        en: "Liana, I just called by phone and — even though I'm still learning Spanish — I managed to book a doctor's appointment (cita) on my own! It's amazing that I started understanding from the very first lessons.",
        ru: "Лиана, я теперь могу позвонить по телефону и, хотя ещё учу испанский, у меня получилось самой взять ситу в больнице. Это же так классно, что я начала понимать с первых уроков!",
        es: "Liana, ¡acabo de llamar por teléfono y, aunque sigo aprendiendo español, conseguí pedir cita en el hospital yo sola! Es increíble empezar a entender desde las primeras clases.",
      },
    },
    {
      avatar: "“",
      name: { en: "Beginner student", ru: "Ученица с нуля", es: "Alumna principiante" },
      level: "A1",
      result: {
        en: "First sentences on lesson 2",
        ru: "Первые фразы уже на 2-м уроке",
        es: "Primeras frases en la 2.ª clase",
      },
      text: {
        en: "Wait — I can already speak in my second lesson! And I can talk about my family without freezing up.",
        ru: "Ой, я уже умею говорить на втором уроке! И уже могу спокойно рассказать о своей семье.",
        es: "¡Vaya, ya consigo hablar en mi segunda clase! Y ya puedo contar sobre mi familia con tranquilidad.",
      },
    },
    {
      avatar: "“",
      name: { en: "1-on-1 coaching student", ru: "Ученик индивидуальных занятий", es: "Alumno de clases 1 a 1" },
      level: "A2 → B1",
      result: {
        en: "Clear system & lifted mood",
        ru: "Ясная система и лёгкость после уроков",
        es: "Claridad y buen ánimo tras cada clase",
      },
      text: {
        en: "Wow, it turns out it's actually this clear! I always finish our lessons in a noticeably better mood.",
        ru: "Вау, оказывается, это так легко! После каждого урока настроение меняется в лучшую сторону.",
        es: "¡Vaya, resulta que así es tan claro! Siempre termino las clases con mucho mejor ánimo.",
      },
    },
  ],

  // Stripe Checkout & Payment Links (Sandbox active for safe testing; flip mode to "live" after adding Live NL Stripe links)
  checkout: {
    mode: "sandbox", // "sandbox" | "live"
    currency: "EUR",
    vatIncluded: true,
    products: {
      singleLesson: {
        priceEur: 45,
        period: "lesson",
        sandboxUrl: "https://buy.stripe.com/test_fZueVfbpZdCV9fa5Le0co00",
        liveUrl: "",
      },
      pack5: {
        priceEur: 205,
        unitEur: 41,
        saveEur: 20,
        period: "pack",
        sandboxUrl: "https://buy.stripe.com/test_aFa00l65F8iBezuddG0co01",
        liveUrl: "",
      },
      pack10: {
        priceEur: 390,
        unitEur: 39,
        saveEur: 60,
        period: "pack",
        sandboxUrl: "https://buy.stripe.com/test_5kQaEZeCb2Yh8b65Le0co02",
        liveUrl: "",
      },
      speakingClub: {
        priceEur: 65,
        period: "month",
        sandboxUrl: "https://buy.stripe.com/test_bJe6oJfGfaqJajeddG0co03",
        liveUrl: "",
      },
      premiumMonthly: {
        priceEur: 19,
        period: "month",
        sandboxUrl: "https://buy.stripe.com/test_7sY5kFcu3buN0IEa1u0co04",
        liveUrl: "",
      },
      premiumYearly: {
        priceEur: 189,
        saveEur: 39,
        period: "year",
        sandboxUrl: "https://buy.stripe.com/test_fZu28tbpZ9mF7722z20co05",
        liveUrl: "",
      },
    },
  },

  // Google Analytics 4 (GA4) — active with EU Consent Mode v2
  analytics: {
    gaMeasurementId: "G-CWRDSS1QDK",
  },

  // Optional: external form endpoint (leave empty to use Cloudflare Worker /api/contact)
  formEndpoint: "",
};
