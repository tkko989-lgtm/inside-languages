/**
 * Inside Languages — Boutique Checkout Preview, Pre-Checkout Modal & Success Page (EN / RU / ES)
 * Uses window.INSIDE_LANGUAGES_CONFIG.checkout and window.IL_SHELL.
 */
(() => {
  const CONFIG = window.INSIDE_LANGUAGES_CONFIG || {};
  const CHECKOUT = CONFIG.checkout || {};
  const PRODUCTS = CHECKOUT.products || {};
  const IS_SANDBOX = CHECKOUT.mode !== "live";
  const TEST_CARD_DIGITS = "4242424242424242";
  const PREVIEW_STORAGE_KEY = "il_checkout_preview";

  let premiumCycle = "monthly"; // "monthly" | "yearly"
  let activeLang = "en";
  let selectedProductKey = null;
  let lastTriggerEl = null;

  const TEXT = {
    en: {
      pageTitle: "Choose Your Plan — Inside Languages",
      eyebrow: IS_SANDBOX ? "Stripe Sandbox · Test Mode" : "Secure Online Checkout",
      title: "Choose your way to learn Spanish",
      lead: IS_SANDBOX
        ? "Pick any plan below — we'll ask for your details and Terms acceptance in a quick step right before Stripe opens. No real money is charged in Sandbox mode."
        : "Pick any plan below — we'll ask for your details and Terms acceptance in a quick step right before encrypted Stripe Checkout opens.",
      sandboxTitle: "Sandbox Test Mode",
      sandboxBody: "Use test card",
      sandboxTail: "· any future date & CVC",
      copyCard: "Copy card",
      copiedCard: "Copied ✓",
      group1Title: "Personal 1-on-1 Coaching & Packs",
      group1Sub: "One-time payments with automatic VAT invoice",
      group2Title: "Community & Online Library",
      group2Sub: "Flexible subscriptions — cancel anytime",
      vatIncl: "VAT (BTW) incl.",
      monthlyLabel: "Monthly",
      yearlyLabel: "Yearly · Save €39",
      selectBtn: "Continue to checkout →",
      selectSubBtn: "Start subscription →",
      unavailable: "Coming soon",
      trust: [
        "Secure Stripe Checkout",
        "Automatic VAT invoice",
        "Cancel subscriptions anytime",
        "Dutch & EU consumer rights",
      ],
      modalEyebrow: IS_SANDBOX ? "Step 2 of 2 · Test Checkout" : "Step 2 of 2 · Almost there",
      modalTitle: "Your details & agreement",
      closeLabel: "Close checkout dialog",
      nameLabel: "Full name *",
      namePlaceholder: "e.g. Anna Petrova",
      emailLabel: "Email address *",
      emailPlaceholder: "name@email.com",
      levelLabel: "Current Spanish level",
      levelOptions: {
        "A1-A2": "Beginner / Elementary (A1–A2)",
        B1: "Intermediate (B1)",
        B2: "Upper-Intermediate (B2)",
        unsure: "Not sure yet",
      },
      contactLabel: "Telegram or WhatsApp",
      contactPlaceholder: "@handle or +34...",
      noteLabel: "Preferred days or learning goal (optional)",
      notePlaceholder: "e.g. Weekday mornings, speaking confidence in Spain...",
      emailHint: "Your email is prefilled in Stripe Checkout for your receipt and access.",
      consentP1: "I accept the ",
      termsLink: "Terms & Conditions",
      consentP2: " and ",
      privacyLink: "Privacy Policy",
      consentP3: ". For instant digital access, I consent to immediate performance and acknowledge losing the 14-day EU withdrawal right once accessed.",
      errName: "Please enter your full name.",
      errEmail: "Please enter a valid email address.",
      errConsent: "Please accept the Terms & Conditions, Privacy Policy, and EU withdrawal notice to continue.",
      submitBtn: IS_SANDBOX ? "Proceed to Sandbox Checkout →" : "Proceed to Stripe Checkout →",
      secureNote: "Encrypted payment powered by Stripe · VAT (BTW) included",
      coaching: [
        {
          key: "singleLesson",
          badge: "1-on-1",
          title: "Single 1-on-1 Lesson",
          desc: "One personal 60-minute online coaching session tailored to your Spanish goals.",
          price: "€45",
          unit: "/ 60 min",
          meta: "One-time payment",
          bullets: [
            "60 min live with Liana (A1–B2)",
            "Authentic everyday Spanish materials",
            "Personal notes & expression recap",
          ],
          highlight: false,
          ctaType: "one_time",
        },
        {
          key: "pack5",
          badge: "Most Popular · Save €20",
          title: "5-Lesson Pack (1-on-1)",
          desc: "Steady momentum with five personal lessons at a preferred pack rate (€41/lesson).",
          price: "€205",
          unit: "€41 / lesson",
          meta: "One-time payment",
          bullets: [
            "5 personal 60-min lessons (A1–B2)",
            "Flexible scheduling with Liana",
            "Save €20 vs single lessons",
          ],
          highlight: true,
          ctaType: "one_time",
        },
        {
          key: "pack10",
          badge: "Best Value · Save €60",
          title: "10-Lesson Pack (1-on-1)",
          desc: "Complete calm transformation with ten 1-on-1 sessions (€39/lesson).",
          price: "€390",
          unit: "€39 / lesson",
          meta: "One-time payment",
          bullets: [
            "10 personal 60-min lessons (A1–B2)",
            "Priority lesson times & notes bank",
            "Save €60 vs single lessons",
          ],
          highlight: false,
          ctaType: "one_time",
        },
      ],
      speakingClub: {
        key: "speakingClub",
        badge: "Community Group",
        title: "Speaking Club (B1–B2)",
        desc: "A warm small group where you turn passive vocabulary into confident, natural everyday speech.",
        price: "€65",
        unit: "/ month",
        meta: "Monthly subscription",
        bullets: [
          "4 weekly 75-min live sessions",
          "Small cozy group (max 6 students)",
          "Prep sheet & key idioms before every call",
        ],
        highlight: false,
        ctaType: "recurring",
      },
      premium: {
        monthly: {
          key: "premiumMonthly",
          badge: "Membership",
          title: "Inside Languages Premium",
          desc: "Your calm, complete Spanish library with every interactive lesson and verb exercise in one place.",
          price: "€19",
          unit: "/ month",
          meta: "Monthly subscription",
          savings: "",
          bullets: [
            "All 8-step interactive video lessons (A1–B2)",
            "Complete Spanish verb trainer (all modes)",
            "New interactive lesson for every long video",
          ],
        },
        yearly: {
          key: "premiumYearly",
          badge: "2 Months Free",
          title: "Inside Languages Premium",
          desc: "Full year of interactive lessons and the complete verb trainer at our lowest monthly cost (€15.75/mo).",
          price: "€189",
          unit: "/ year",
          meta: "Yearly subscription",
          savings: "Save €39 vs monthly billing",
          bullets: [
            "All 8-step interactive video lessons (A1–B2)",
            "Complete Spanish verb trainer (all modes)",
            "New interactive lesson for every long video",
          ],
        },
      },
      successBadge: IS_SANDBOX ? "Sandbox Test Complete" : "Payment Received",
      successTitle: IS_SANDBOX ? "Sandbox test payment complete!" : "Thank you for joining Inside Languages!",
      successTitleNamed: IS_SANDBOX ? "All set, {name} — test payment complete!" : "Welcome to Inside Languages, {name}!",
      successBody: IS_SANDBOX
        ? "Everything worked end-to-end — Stripe redirected you right back here after test checkout. No real money was charged."
        : "Your payment is confirmed and your receipt is on its way from Stripe. Liana will follow up shortly with next steps.",
      btnTrainer: "Open Verb Trainer",
      btnLesson: "Open Interactive Lesson",
      btnHome: "Back to Home",
    },
    ru: {
      pageTitle: "Выбор формата и оплата — Inside Languages",
      eyebrow: IS_SANDBOX ? "Stripe Sandbox · Тестовый режим" : "Безопасная онлайн-оплата",
      title: "Выбери свой формат изучения испанского",
      lead: IS_SANDBOX
        ? "Выбери любой вариант ниже — перед переходом в Stripe откроется короткое окно для твоих данных и принятия Условий. В режиме Sandbox деньги не списываются."
        : "Выбери любой вариант ниже — перед переходом к защищённой оплате Stripe откроется окно для твоих данных и принятия Условий.",
      sandboxTitle: "Режим Sandbox",
      sandboxBody: "Тестовая карта",
      sandboxTail: "· любая будущая дата и CVC",
      copyCard: "Копировать",
      copiedCard: "Скопировано ✓",
      group1Title: "Индивидуальные занятия 1-на-1 и пакеты",
      group1Sub: "Разовая оплата с автоматической квитанцией и НДС",
      group2Title: "Сообщество и онлайн-библиотека",
      group2Sub: "Гибкие подписки — можно отменить в любой момент",
      vatIncl: "с НДС (BTW)",
      monthlyLabel: "Помесячно",
      yearlyLabel: "На год · −€39",
      selectBtn: "Перейти к оформлению →",
      selectSubBtn: "Оформить подписку →",
      unavailable: "Скоро",
      trust: [
        "Защищённая оплата Stripe",
        "Автоматическая квитанция с НДС",
        "Отмена подписки в любой момент",
        "Защита прав клиента в ЕС",
      ],
      modalEyebrow: IS_SANDBOX ? "Шаг 2 из 2 · Тест оплаты" : "Шаг 2 из 2 · Почти готово",
      modalTitle: "Твои данные и согласие",
      closeLabel: "Закрыть окно",
      nameLabel: "Имя и фамилия *",
      namePlaceholder: "Например, Анна Петрова",
      emailLabel: "Электронная почта *",
      emailPlaceholder: "name@email.com",
      levelLabel: "Твой уровень испанского",
      levelOptions: {
        "A1-A2": "Начальный (A1–A2)",
        B1: "Средний (B1)",
        B2: "Выше среднего (B2)",
        unsure: "Пока не знаю",
      },
      contactLabel: "Telegram или WhatsApp",
      contactPlaceholder: "@username или +34...",
      noteLabel: "Удобные дни или цель (по желанию)",
      notePlaceholder: "Например, будни утром, увереннее говорить в Испании...",
      emailHint: "Твой email автоматически подставится в Stripe для квитанции и доступа.",
      consentP1: "Я принимаю ",
      termsLink: "Общие условия",
      consentP2: " и ",
      privacyLink: "Политику конфиденциальности",
      consentP3: ". Для мгновенного цифрового доступа я соглашаюсь на немедленное оказание услуги и понимаю, что теряю 14-дневное право на отказ в ЕС после получения доступа.",
      errName: "Пожалуйста, укажи имя и фамилию.",
      errEmail: "Пожалуйста, укажи корректный email.",
      errConsent: "Пожалуйста, прими Общие условия, Политику конфиденциальности и правило ЕС для продолжения.",
      submitBtn: IS_SANDBOX ? "Перейти к тесту в Stripe →" : "Перейти к оплате Stripe →",
      secureNote: "Защищённый платёж через Stripe · НДС (BTW) включён",
      coaching: [
        {
          key: "singleLesson",
          badge: "1-на-1",
          title: "Разовый урок 1-на-1",
          desc: "Одно персональное 60-минутное онлайн-занятие под твои цели.",
          price: "€45",
          unit: "/ 60 мин",
          meta: "Разовая оплата",
          bullets: [
            "60 мин лично с Лианой (A1–B2)",
            "Аутентичные материалы из живой речи",
            "Личный конспект и банк выражений",
          ],
          highlight: false,
          ctaType: "one_time",
        },
        {
          key: "pack5",
          badge: "Выбор учеников · −€20",
          title: "Пакет на 5 уроков",
          desc: "Стабильный прогресс: пять личных занятий по выгодной ставке (€41/урок).",
          price: "€205",
          unit: "€41 / урок",
          meta: "Разовая оплата",
          bullets: [
            "5 персональных уроков по 60 мин",
            "Гибкий график с Лианой",
            "Экономия €20 по сравнению с разовыми",
          ],
          highlight: true,
          ctaType: "one_time",
        },
        {
          key: "pack10",
          badge: "Выгодно · −€60",
          title: "Пакет на 10 уроков",
          desc: "Глубокий системный результат: десять занятий 1-на-1 (€39/урок).",
          price: "€390",
          unit: "€39 / урок",
          meta: "Разовая оплата",
          bullets: [
            "10 персональных уроков по 60 мин",
            "Приоритетное время и банк заметок",
            "Экономия €60 по сравнению с разовыми",
          ],
          highlight: false,
          ctaType: "one_time",
        },
      ],
      speakingClub: {
        key: "speakingClub",
        badge: "Мини-группа",
        title: "Разговорный клуб (B1–B2)",
        desc: "Тёплая группа, где пассивный словарь превращается в живую и спокойную речь.",
        price: "€65",
        unit: "/ месяц",
        meta: "Ежемесячная подписка",
        bullets: [
          "4 еженедельные встречи по 75 мин",
          "Уютная мини-группа (до 6 человек)",
          "Подготовка и выражения перед встречей",
        ],
        highlight: false,
        ctaType: "recurring",
      },
      premium: {
        monthly: {
          key: "premiumMonthly",
          badge: "Подписка",
          title: "Inside Languages Premium",
          desc: "Твоя полная библиотека испанского: интерактивные видеоуроки и тренажёр в одном месте.",
          price: "€19",
          unit: "/ месяц",
          meta: "Ежемесячная подписка",
          savings: "",
          bullets: [
            "Все 8-шаговые видеоуроки (A1–B2)",
            "Полный тренажёр испанских глаголов",
            "Новый урок к каждому длинному видео",
          ],
        },
        yearly: {
          key: "premiumYearly",
          badge: "2 месяца в подарок",
          title: "Inside Languages Premium",
          desc: "Целый год уроков и полного тренажёра по самой выгодной цене (€15.75/мес).",
          price: "€189",
          unit: "/ год",
          meta: "Годовая подписка",
          savings: "Экономия €39 по сравнению с помесячной",
          bullets: [
            "Все 8-шаговые видеоуроки (A1–B2)",
            "Полный тренажёр испанских глаголов",
            "Новый урок к каждому длинному видео",
          ],
        },
      },
      successBadge: IS_SANDBOX ? "Тест Sandbox завершён" : "Оплата получена",
      successTitle: IS_SANDBOX ? "Тестовая оплата прошла успешно!" : "Спасибо, что ты с Inside Languages!",
      successTitleNamed: IS_SANDBOX ? "Всё готово, {name} — тест прошёл!" : "Добро пожаловать в Inside Languages, {name}!",
      successBody: IS_SANDBOX
        ? "Всё сработало: Stripe успешно вернул тебя на эту страницу после тестовой оплаты. Настоящие деньги не списывались."
        : "Оплата подтверждена, квитанция от Stripe придёт на почту. Лиана скоро свяжется с тобой с дальнейшими шагами.",
      btnTrainer: "Открыть тренажёр",
      btnLesson: "Открыть видеоурок",
      btnHome: "На главную",
    },
    es: {
      pageTitle: "Elige tu plan — Inside Languages",
      eyebrow: IS_SANDBOX ? "Stripe Sandbox · Modo prueba" : "Pago online seguro",
      title: "Elige tu forma de aprender español",
      lead: IS_SANDBOX
        ? "Selecciona cualquier plan: antes de abrir Stripe te pediremos tus datos y la aceptación de las Condiciones. No se cobra dinero real en Sandbox."
        : "Selecciona cualquier plan: antes de abrir el pago seguro en Stripe te pediremos tus datos y la aceptación de las Condiciones.",
      sandboxTitle: "Modo Sandbox",
      sandboxBody: "Tarjeta de prueba",
      sandboxTail: "· cualquier fecha futura y CVC",
      copyCard: "Copiar",
      copiedCard: "Copiado ✓",
      group1Title: "Clases individuales 1 a 1 y bonos",
      group1Sub: "Pagos únicos con factura e IVA automático",
      group2Title: "Comunidad y biblioteca online",
      group2Sub: "Suscripciones flexibles — cancela cuando quieras",
      vatIncl: "IVA (BTW) incl.",
      monthlyLabel: "Mensual",
      yearlyLabel: "Anual · Ahorra €39",
      selectBtn: "Continuar al pago →",
      selectSubBtn: "Iniciar suscripción →",
      unavailable: "Próximamente",
      trust: [
        "Pago cifrado con Stripe",
        "Factura con IVA automática",
        "Cancela suscripciones cuando quieras",
        "Protección al consumidor UE",
      ],
      modalEyebrow: IS_SANDBOX ? "Paso 2 de 2 · Pago de prueba" : "Paso 2 de 2 · Casi listo",
      modalTitle: "Tus datos y aceptación",
      closeLabel: "Cerrar ventana",
      nameLabel: "Nombre completo *",
      namePlaceholder: "p. ej. Ana García",
      emailLabel: "Correo electrónico *",
      emailPlaceholder: "nombre@email.com",
      levelLabel: "Nivel actual de español",
      levelOptions: {
        "A1-A2": "Principiante / Elemental (A1–A2)",
        B1: "Intermedio (B1)",
        B2: "Intermedio alto (B2)",
        unsure: "Aún no lo sé",
      },
      contactLabel: "Telegram o WhatsApp",
      contactPlaceholder: "@usuario o +34...",
      noteLabel: "Días preferidos u objetivo (opcional)",
      notePlaceholder: "p. ej. Mañanas entre semana, soltura al hablar en España...",
      emailHint: "Tu correo se rellenará automáticamente en Stripe para el recibo y acceso.",
      consentP1: "Acepto las ",
      termsLink: "Condiciones Generales",
      consentP2: " y la ",
      privacyLink: "Política de Privacidad",
      consentP3: ". Para el acceso digital inmediato, consiento el inicio inmediato del servicio y entiendo que renuncio al derecho de desistimiento de 14 días en la UE una vez accedido.",
      errName: "Por favor, indica tu nombre completo.",
      errEmail: "Por favor, introduce un correo electrónico válido.",
      errConsent: "Acepta las Condiciones, la Política de Privacidad y el aviso de desistimiento UE para continuar.",
      submitBtn: IS_SANDBOX ? "Ir a prueba en Stripe →" : "Ir al pago en Stripe →",
      secureNote: "Pago cifrado con Stripe · IVA (BTW) incluido",
      coaching: [
        {
          key: "singleLesson",
          badge: "1 a 1",
          title: "Clase individual 1 a 1",
          desc: "Una sesión personal online de 60 minutos adaptada a tus metas.",
          price: "€45",
          unit: "/ 60 min",
          meta: "Pago único",
          bullets: [
            "60 min en directo con Liana (A1–B2)",
            "Materiales auténticos de español real",
            "Resumen personal de expresiones",
          ],
          highlight: false,
          ctaType: "one_time",
        },
        {
          key: "pack5",
          badge: "Más popular · −€20",
          title: "Bono de 5 clases (1 a 1)",
          desc: "Progreso constante con cinco sesiones a mejor tarifa (€41/clase).",
          price: "€205",
          unit: "€41 / clase",
          meta: "Pago único",
          bullets: [
            "5 clases personales de 60 min",
            "Horario flexible con Liana",
            "Ahorras €20 frente a clases sueltas",
          ],
          highlight: true,
          ctaType: "one_time",
        },
        {
          key: "pack10",
          badge: "Mejor precio · −€60",
          title: "Bono de 10 clases (1 a 1)",
          desc: "Transformación serena y completa con diez clases (€39/clase).",
          price: "€390",
          unit: "€39 / clase",
          meta: "Pago único",
          bullets: [
            "10 clases personales de 60 min",
            "Prioridad de horarios y cuaderno",
            "Ahorras €60 frente a clases sueltas",
          ],
          highlight: false,
          ctaType: "one_time",
        },
      ],
      speakingClub: {
        key: "speakingClub",
        badge: "Grupo reducido",
        title: "Club de conversación (B1–B2)",
        desc: "Un grupo acogedor donde conviertes el vocabulario pasivo en español real y fluido.",
        price: "€65",
        unit: "/ mes",
        meta: "Suscripción mensual",
        bullets: [
          "4 sesiones semanales de 75 min",
          "Grupo reducido (máx. 6 personas)",
          "Guía y expresiones antes de cada clase",
        ],
        highlight: false,
        ctaType: "recurring",
      },
      premium: {
        monthly: {
          key: "premiumMonthly",
          badge: "Membresía",
          title: "Inside Languages Premium",
          desc: "Tu biblioteca completa de español: lecciones interactivas y entrenador en un solo lugar.",
          price: "€19",
          unit: "/ mes",
          meta: "Suscripción mensual",
          savings: "",
          bullets: [
            "Todas las videolecciones de 8 pasos (A1–B2)",
            "Entrenador completo de verbos en español",
            "Nueva lección por cada vídeo largo",
          ],
        },
        yearly: {
          key: "premiumYearly",
          badge: "2 meses gratis",
          title: "Inside Languages Premium",
          desc: "Todo un año de lecciones interactivas y entrenador al mejor precio (€15,75/mes).",
          price: "€189",
          unit: "/ año",
          meta: "Suscripción anual",
          savings: "Ahorras €39 respecto al plan mensual",
          bullets: [
            "Todas las videolecciones de 8 pasos (A1–B2)",
            "Entrenador completo de verbos en español",
            "Nueva lección por cada vídeo largo",
          ],
        },
      },
      successBadge: IS_SANDBOX ? "Prueba completada" : "Pago confirmado",
      successTitle: IS_SANDBOX ? "¡Prueba de pago en Sandbox completada!" : "¡Gracias por unirte a Inside Languages!",
      successTitleNamed: IS_SANDBOX ? "¡Todo listo, {name} — prueba completada!" : "¡Bienvenido/a a Inside Languages, {name}!",
      successBody: IS_SANDBOX
        ? "Todo funcionó correctamente: Stripe te redirigió aquí tras la prueba. No se ha cobrado dinero real."
        : "Tu pago está confirmado y recibirás el recibo de Stripe por correo. Liana te escribirá pronto con los siguientes pasos.",
      btnTrainer: "Abrir entrenador",
      btnLesson: "Abrir videolección",
      btnHome: "Volver al inicio",
    },
  };

  function escapeHtml(val) {
    return String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function setEl(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function getPlanDetails(lang, productKey) {
    const t = TEXT[lang] || TEXT.en;
    for (const c of t.coaching) {
      if (c.key === productKey) return c;
    }
    if (t.speakingClub.key === productKey) return t.speakingClub;
    if (t.premium.monthly.key === productKey) return t.premium.monthly;
    if (t.premium.yearly.key === productKey) return t.premium.yearly;
    return null;
  }

  function getStripeUrl(productKey) {
    const cfg = PRODUCTS[productKey] || {};
    return IS_SANDBOX ? cfg.sandboxUrl : cfg.liveUrl;
  }

  function openModal(productKey, triggerEl) {
    const modal = document.getElementById("checkout-modal");
    const plan = getPlanDetails(activeLang, productKey);
    const t = TEXT[activeLang] || TEXT.en;
    if (!modal || !plan) return;

    selectedProductKey = productKey;
    lastTriggerEl = triggerEl || null;

    setEl("co-summary-badge", plan.badge);
    setEl("co-summary-title", plan.title);
    setEl("co-summary-price", `${plan.price}${plan.unit && plan.unit.startsWith("/") ? " " + plan.unit : ""}`);
    setEl("co-summary-meta", `${plan.meta} · ${t.vatIncl}`);

    const errEl = document.getElementById("co-modal-error");
    if (errEl) {
      errEl.hidden = true;
      errEl.textContent = "";
    }
    const consentEl = document.getElementById("co-consent");
    if (consentEl) consentEl.checked = false;

    modal.hidden = false;
    document.body.classList.add("modal-open");

    setTimeout(() => {
      const nameInput = document.getElementById("co-name");
      if (nameInput) nameInput.focus();
    }, 60);
  }

  function closeModal() {
    const modal = document.getElementById("checkout-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  function renderPlanCard(item, t, extraTopHtml = "") {
    const url = getStripeUrl(item.key);
    const btnLabel = item.ctaType === "recurring" ? t.selectSubBtn : t.selectBtn;
    const cls = item.highlight ? "checkout-item checkout-item--highlight" : "checkout-item";
    const btnCls = item.highlight ? "btn btn--coral checkout-item__btn" : "btn btn--primary checkout-item__btn";
    const bulletsHtml = Array.isArray(item.bullets)
      ? `<ul class="program-list checkout-item__list">${item.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
      : "";
    const savingsHtml = item.savings ? `<span class="price-pill checkout-item__savings">${escapeHtml(item.savings)}</span>` : "";

    const actionHtml = url
      ? `<button class="${btnCls}" type="button" data-open-checkout="${escapeHtml(item.key)}">${escapeHtml(btnLabel)}</button>`
      : `<button class="btn btn--outline checkout-item__btn" type="button" disabled>${escapeHtml(t.unavailable)}</button>`;

    return `
      <article class="${cls}">
        <div>
          <div class="checkout-item__top">
            <span class="program-card__badge${item.highlight ? " checkout-badge--coral" : ""}">${escapeHtml(item.badge)}</span>
            ${extraTopHtml}
          </div>
          <h3 class="checkout-item__title">${escapeHtml(item.title)}</h3>
          <p class="checkout-item__desc">${escapeHtml(item.desc)}</p>
          <div class="checkout-item__price-box">
            <div class="checkout-item__price-row">
              <span class="checkout-item__price">${escapeHtml(item.price)}</span>
              <span class="checkout-item__unit">${escapeHtml(item.unit)}</span>
            </div>
            <span class="checkout-item__meta">${escapeHtml(item.meta)} · ${escapeHtml(t.vatIncl)}</span>
            ${savingsHtml}
          </div>
          ${bulletsHtml}
        </div>
        ${actionHtml}
      </article>`;
  }

  function renderCheckoutPreview(lang) {
    const coachingGrid = document.getElementById("checkout-grid-coaching");
    const membershipsGrid = document.getElementById("checkout-grid-memberships");
    if (!coachingGrid || !membershipsGrid) return;

    activeLang = lang;
    const t = TEXT[lang] || TEXT.en;
    document.title = t.pageTitle;

    setEl("checkout-eyebrow", t.eyebrow);
    setEl("checkout-title", t.title);
    setEl("checkout-lead", t.lead);
    setEl("sandbox-title", t.sandboxTitle);
    setEl("sandbox-body", t.sandboxBody);
    setEl("sandbox-tail", t.sandboxTail);
    setEl("copy-test-card", t.copyCard);
    setEl("checkout-group-1-title", t.group1Title);
    setEl("checkout-group-1-sub", t.group1Sub);
    setEl("checkout-group-2-title", t.group2Title);
    setEl("checkout-group-2-sub", t.group2Sub);

    // Localize modal copy
    setEl("co-modal-eyebrow", t.modalEyebrow);
    setEl("co-modal-title", t.modalTitle);
    const closeBtn = document.getElementById("co-modal-close");
    if (closeBtn) closeBtn.setAttribute("aria-label", t.closeLabel);
    setEl("co-name-label", t.nameLabel);
    setEl("co-email-label", t.emailLabel);
    setEl("co-level-label", t.levelLabel);
    setEl("co-contact-label", t.contactLabel);
    setEl("co-note-label", t.noteLabel);
    setEl("co-email-hint", t.emailHint);
    setEl("co-consent-p1", t.consentP1);
    setEl("co-terms-link", t.termsLink);
    setEl("co-consent-p2", t.consentP2);
    setEl("co-privacy-link", t.privacyLink);
    setEl("co-consent-p3", t.consentP3);
    setEl("co-modal-submit", t.submitBtn);
    setEl("co-modal-secure", t.secureNote);

    const setPh = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.setAttribute("placeholder", val);
    };
    setPh("co-name", t.namePlaceholder);
    setPh("co-email", t.emailPlaceholder);
    setPh("co-contact", t.contactPlaceholder);
    setPh("co-note", t.notePlaceholder);

    const levelSel = document.getElementById("co-level");
    if (levelSel) {
      const curVal = levelSel.value || "B1";
      levelSel.innerHTML = Object.entries(t.levelOptions)
        .map(([k, v]) => `<option value="${escapeHtml(k)}">${escapeHtml(v)}</option>`)
        .join("");
      levelSel.value = curVal;
    }

    const sandboxBanner = document.getElementById("sandbox-banner");
    if (sandboxBanner) sandboxBanner.hidden = !IS_SANDBOX;

    // Group 1: 1-on-1 Coaching & Packs
    coachingGrid.innerHTML = t.coaching.map((item) => renderPlanCard(item, t)).join("");

    // Group 2: Speaking Club + Premium with interactive Monthly / Yearly pill toggle
    const activePremium = { ...t.premium[premiumCycle], highlight: true, ctaType: "recurring" };
    const toggleHtml = `
      <div class="billing-toggle" role="group" aria-label="Billing interval">
        <button class="billing-toggle__btn" type="button" data-billing-toggle="monthly" aria-pressed="${premiumCycle === "monthly"}">${escapeHtml(t.monthlyLabel)}</button>
        <button class="billing-toggle__btn" type="button" data-billing-toggle="yearly" aria-pressed="${premiumCycle === "yearly"}">${escapeHtml(t.yearlyLabel)}</button>
      </div>`;
    membershipsGrid.innerHTML =
      renderPlanCard(t.speakingClub, t) + renderPlanCard(activePremium, t, toggleHtml);

    // Trust bar
    const trustEl = document.getElementById("checkout-trust");
    if (trustEl && Array.isArray(t.trust)) {
      trustEl.innerHTML = t.trust
        .map(
          (item) =>
            `<div class="checkout-trust__item"><span class="checkout-trust__icon" aria-hidden="true">✓</span><span>${escapeHtml(item)}</span></div>`
        )
        .join("");
    }

    // Bind Monthly / Yearly toggle
    membershipsGrid.querySelectorAll("[data-billing-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-billing-toggle");
        if (next === "monthly" || next === "yearly") {
          premiumCycle = next;
          renderCheckoutPreview(activeLang);
        }
      });
    });

    // Bind modal openers
    document.querySelectorAll("[data-open-checkout]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-open-checkout");
        openModal(key, btn);
      });
    });

    // Refresh summary text if modal is currently open
    const modal = document.getElementById("checkout-modal");
    if (modal && !modal.hidden && selectedProductKey) {
      const plan = getPlanDetails(lang, selectedProductKey);
      if (plan) {
        setEl("co-summary-badge", plan.badge);
        setEl("co-summary-title", plan.title);
        setEl("co-summary-price", `${plan.price}${plan.unit && plan.unit.startsWith("/") ? " " + plan.unit : ""}`);
        setEl("co-summary-meta", `${plan.meta} · ${t.vatIncl}`);
      }
    }
  }

  function wireStaticControls() {
    // 1-click copy test card button
    const copyBtn = document.getElementById("copy-test-card");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const t = TEXT[activeLang] || TEXT.en;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(TEST_CARD_DIGITS);
          } else {
            const ta = document.createElement("textarea");
            ta.value = TEST_CARD_DIGITS;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
          }
          copyBtn.textContent = t.copiedCard;
          setTimeout(() => {
            const cur = TEXT[activeLang] || TEXT.en;
            copyBtn.textContent = cur.copyCard;
          }, 2000);
        } catch (_) {
          copyBtn.textContent = TEST_CARD_DIGITS;
        }
      });
    }

    // Modal close buttons / backdrop / Escape
    const closeBtn = document.getElementById("co-modal-close");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    document.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", closeModal));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    // Modal submit -> validate details & Terms -> redirect into Stripe Checkout with prefilled_email + locale
    const form = document.getElementById("co-modal-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const t = TEXT[activeLang] || TEXT.en;
        const errEl = document.getElementById("co-modal-error");
        const nameEl = document.getElementById("co-name");
        const emailEl = document.getElementById("co-email");
        const levelEl = document.getElementById("co-level");
        const consentEl = document.getElementById("co-consent");

        const showErr = (msg, focusTarget) => {
          if (errEl) {
            errEl.textContent = msg;
            errEl.hidden = false;
          }
          if (focusTarget) focusTarget.focus();
        };

        const name = String(nameEl?.value || "").trim();
        const email = String(emailEl?.value || "").trim();
        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!name) return showErr(t.errName, nameEl);
        if (!emailValid) return showErr(t.errEmail, emailEl);
        if (!consentEl || !consentEl.checked) return showErr(t.errConsent, consentEl);

        if (errEl) {
          errEl.hidden = true;
          errEl.textContent = "";
        }

        const baseUrl = getStripeUrl(selectedProductKey);
        const plan = getPlanDetails(activeLang, selectedProductKey);
        if (!baseUrl) return;

        try {
          sessionStorage.setItem(
            PREVIEW_STORAGE_KEY,
            JSON.stringify({
              name,
              productTitle: plan ? plan.title : "",
              priceText: plan ? `${plan.price}${plan.unit && plan.unit.startsWith("/") ? " " + plan.unit : ""}` : "",
              level: String(levelEl?.value || ""),
              mode: IS_SANDBOX ? "sandbox" : "live",
            })
          );
        } catch (_) {
          // ignore storage errors
        }

        if (window.IL_SHELL && typeof window.IL_SHELL.trackEvent === "function") {
          window.IL_SHELL.trackEvent("checkout_proceed", {
            product: selectedProductKey || "",
            mode: IS_SANDBOX ? "sandbox" : "live",
            language: activeLang,
          });
        }

        const checkoutUrl = new URL(baseUrl);
        checkoutUrl.searchParams.set("prefilled_email", email);
        checkoutUrl.searchParams.set("locale", activeLang);
        window.location.assign(checkoutUrl.toString());
      });
    }
  }

  function renderSuccessPage(lang) {
    const badge = document.getElementById("success-badge");
    if (!badge) return;
    const t = TEXT[lang] || TEXT.en;
    document.title = `${t.successTitle} — Inside Languages`;
    badge.textContent = t.successBadge;

    let preview = null;
    try {
      const raw = sessionStorage.getItem(PREVIEW_STORAGE_KEY);
      if (raw) preview = JSON.parse(raw);
    } catch (_) {
      preview = null;
    }

    const firstName = preview && preview.name ? String(preview.name).trim().split(/\s+/)[0] : "";
    const heading = firstName ? t.successTitleNamed.replace("{name}", firstName) : t.successTitle;

    setEl("success-title", heading);
    setEl("success-body", t.successBody);
    setEl("success-btn-trainer", t.btnTrainer);
    setEl("success-btn-lesson", t.btnLesson);
    setEl("success-btn-home", t.btnHome);

    const summaryEl = document.getElementById("success-summary");
    if (summaryEl && preview && preview.productTitle) {
      summaryEl.innerHTML = `<strong>${escapeHtml(preview.productTitle)}</strong>${
        preview.priceText ? ` <span>· ${escapeHtml(preview.priceText)}</span>` : ""
      }`;
      summaryEl.hidden = false;
    }

    const homeBtn = document.getElementById("success-btn-home");
    if (homeBtn) homeBtn.setAttribute("href", lang === "en" ? "/" : `/${lang}/`);
  }

  function render(lang) {
    renderCheckoutPreview(lang);
    renderSuccessPage(lang);
  }

  document.addEventListener("DOMContentLoaded", () => {
    wireStaticControls();
    const lang = window.IL_SHELL ? window.IL_SHELL.getLang() : "en";
    render(lang);
    if (window.IL_SHELL) {
      window.IL_SHELL.onLangChange((nextLang) => render(nextLang));
    }
  });
})();
