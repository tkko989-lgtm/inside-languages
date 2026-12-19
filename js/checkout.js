/**
 * Inside Languages — Stripe Checkout Preview & Success Page Logic (EN / RU / ES)
 * Uses window.INSIDE_LANGUAGES_CONFIG.checkout and window.IL_SHELL.
 */
(() => {
  const CONFIG = window.INSIDE_LANGUAGES_CONFIG || {};
  const CHECKOUT = CONFIG.checkout || {};
  const PRODUCTS = CHECKOUT.products || {};
  const IS_SANDBOX = CHECKOUT.mode !== "live";

  const TEXT = {
    en: {
      pageTitle: "Stripe Checkout Preview (Sandbox Test) — Inside Languages",
      eyebrow: IS_SANDBOX ? "Stripe Sandbox · Test Mode" : "Secure Online Checkout",
      title: IS_SANDBOX ? "Test checkout for all 6 options" : "Choose your plan & pay securely",
      lead: IS_SANDBOX
        ? "These links connect directly to your Stripe Sandbox (test mode). No real money is charged."
        : "Total EUR consumer prices include VAT (BTW). Processed securely by Stripe.",
      sandboxBannerTitle: "Sandbox Test Mode — No real charges.",
      sandboxBannerBody: "Use Stripe's official test card",
      sandboxBannerTail: "with any future expiry date and any 3-digit CVC.",
      consentPrefix: "I accept the ",
      consentLink: "Terms & Conditions",
      consentSuffix: ". For instant digital access (Premium), I consent to immediate performance and acknowledge losing the 14-day EU withdrawal right once accessed.",
      consentWarn: "Please tick the Terms & EU withdrawal checkbox first to open Stripe Checkout.",
      vatIncl: "VAT (BTW) incl.",
      payBtn: IS_SANDBOX ? "Test Checkout →" : "Pay securely →",
      paySubBtn: IS_SANDBOX ? "Test Subscription →" : "Subscribe →",
      unavailable: "Coming soon",
      items: [
        {
          key: "singleLesson",
          badge: "1-on-1",
          title: "Single 1-on-1 Lesson",
          desc: "One 60-minute personal online Spanish coaching session with Liana (A1–B2).",
          meta: "One-time payment",
          type: "one_time",
          highlight: false,
        },
        {
          key: "pack5",
          badge: "Save €20",
          title: "5-Lesson Pack (1-on-1)",
          desc: "Five personal 60-minute Spanish lessons with Liana (€41 per lesson).",
          meta: "One-time payment",
          type: "one_time",
          highlight: true,
        },
        {
          key: "pack10",
          badge: "Best value · Save €60",
          title: "10-Lesson Pack (1-on-1)",
          desc: "Ten personal 60-minute Spanish lessons with Liana (€39 per lesson).",
          meta: "One-time payment",
          type: "one_time",
          highlight: false,
        },
        {
          key: "speakingClub",
          badge: "Monthly group",
          title: "Speaking Club (B1–B2)",
          desc: "Four weekly 75-minute small-group sessions per month (max 6 students).",
          meta: "Monthly subscription",
          type: "recurring",
          highlight: false,
        },
        {
          key: "premiumMonthly",
          badge: "Membership",
          title: "Inside Languages Premium",
          desc: "All interactive 8-step video lessons + complete Spanish verb trainer.",
          meta: "Monthly subscription",
          type: "recurring",
          highlight: false,
        },
        {
          key: "premiumYearly",
          badge: "2 months free",
          title: "Premium — Yearly Plan",
          desc: "Full year of interactive lessons and verb trainer (save €39 vs monthly).",
          meta: "Yearly subscription",
          type: "recurring",
          highlight: true,
        },
      ],
      successBadge: IS_SANDBOX ? "Sandbox Test Complete" : "Payment Received",
      successTitle: IS_SANDBOX ? "Sandbox test payment complete!" : "Thank you for joining Inside Languages!",
      successBody: IS_SANDBOX
        ? "Everything worked end-to-end — Stripe redirected you right back here after test checkout. No real money was charged."
        : "Your payment is confirmed and your receipt is on its way from Stripe. Liana will follow up shortly with next steps.",
      btnTrainer: "Open Verb Trainer",
      btnLesson: "Open Interactive Lesson",
      btnHome: "Back to Home",
    },
    ru: {
      pageTitle: "Тест оплаты Stripe (Sandbox) — Inside Languages",
      eyebrow: IS_SANDBOX ? "Stripe Sandbox · Тестовый режим" : "Безопасная онлайн-оплата",
      title: IS_SANDBOX ? "Тест оплаты для всех 6 вариантов" : "Выбери формат и оплати онлайн",
      lead: IS_SANDBOX
        ? "Эти ссылки ведут в твой Stripe Sandbox (тестовый режим). Настоящие деньги не списываются."
        : "Цены в евро указаны с учётом НДС (BTW). Оплата проходит безопасно через Stripe.",
      sandboxBannerTitle: "Тестовый режим Sandbox — без реальных списаний.",
      sandboxBannerBody: "Используй официальную тестовую карту Stripe",
      sandboxBannerTail: "с любой будущей датой и любым 3-значным CVC.",
      consentPrefix: "Я принимаю ",
      consentLink: "Общие условия",
      consentSuffix: ". Для мгновенного цифрового доступа (Premium) я соглашаюсь на немедленное оказание услуги и понимаю, что теряю 14-дневное право на отказ в ЕС после получения доступа.",
      consentWarn: "Сначала отметь согласие с Общими условиями и правилом ЕС.",
      vatIncl: "с НДС (BTW)",
      payBtn: IS_SANDBOX ? "Тест оплаты →" : "Оплатить →",
      paySubBtn: IS_SANDBOX ? "Тест подписки →" : "Оформить подписку →",
      unavailable: "Скоро",
      items: [
        {
          key: "singleLesson",
          badge: "1-на-1",
          title: "Разовый урок 1-на-1",
          desc: "Одно персональное 60-минутное онлайн-занятие с Лианой (A1–B2).",
          meta: "Разовая оплата",
          type: "one_time",
          highlight: false,
        },
        {
          key: "pack5",
          badge: "Экономия €20",
          title: "Пакет на 5 уроков",
          desc: "Пять личных занятий по 60 минут с Лианой (€41 за урок).",
          meta: "Разовая оплата",
          type: "one_time",
          highlight: true,
        },
        {
          key: "pack10",
          badge: "Выгодно · −€60",
          title: "Пакет на 10 уроков",
          desc: "Десять личных занятий по 60 минут с Лианой (€39 за урок).",
          meta: "Разовая оплата",
          type: "one_time",
          highlight: false,
        },
        {
          key: "speakingClub",
          badge: "Мини-группа",
          title: "Разговорный клуб (B1–B2)",
          desc: "4 еженедельные встречи по 75 минут в месяц (до 6 участников).",
          meta: "Подписка раз в месяц",
          type: "recurring",
          highlight: false,
        },
        {
          key: "premiumMonthly",
          badge: "Подписка",
          title: "Inside Languages Premium",
          desc: "Все 8-шаговые интерактивные видеоуроки + полный тренажёр глаголов.",
          meta: "Подписка раз в месяц",
          type: "recurring",
          highlight: false,
        },
        {
          key: "premiumYearly",
          badge: "2 месяца в подарок",
          title: "Premium — годовой план",
          desc: "Полный год доступа к урокам и тренажёру (экономия €39 в год).",
          meta: "Годовая подписка",
          type: "recurring",
          highlight: true,
        },
      ],
      successBadge: IS_SANDBOX ? "Тест Sandbox завершён" : "Оплата получена",
      successTitle: IS_SANDBOX ? "Тестовая оплата прошла успешно!" : "Спасибо, что ты с Inside Languages!",
      successBody: IS_SANDBOX
        ? "Всё сработало: Stripe успешно вернул тебя на эту страницу после тестовой оплаты. Настоящие деньги не списывались."
        : "Оплата подтверждена, квитанция от Stripe придёт на почту. Лиана скоро свяжется с тобой с дальнейшими шагами.",
      btnTrainer: "Открыть тренажёр",
      btnLesson: "Открыть видеоурок",
      btnHome: "На главную",
    },
    es: {
      pageTitle: "Prueba de pago Stripe (Sandbox) — Inside Languages",
      eyebrow: IS_SANDBOX ? "Stripe Sandbox · Modo de prueba" : "Pago online seguro",
      title: IS_SANDBOX ? "Prueba de pago para las 6 opciones" : "Elige tu plan y paga de forma segura",
      lead: IS_SANDBOX
        ? "Estos enlaces conectan con tu Stripe Sandbox (modo de prueba). No se cobra dinero real."
        : "Precios totales en EUR con IVA (BTW) incluido. Procesado de forma segura por Stripe.",
      sandboxBannerTitle: "Modo de prueba Sandbox — sin cargos reales.",
      sandboxBannerBody: "Usa la tarjeta de prueba oficial de Stripe",
      sandboxBannerTail: "con cualquier fecha futura y cualquier CVC de 3 dígitos.",
      consentPrefix: "Acepto las ",
      consentLink: "Condiciones Generales",
      consentSuffix: ". Para el acceso digital inmediato (Premium), consiento el inicio inmediato del servicio y entiendo que renuncio al derecho de desistimiento de 14 días en la UE una vez accedido.",
      consentWarn: "Marca primero la casilla de Condiciones y desistimiento UE para abrir Stripe.",
      vatIncl: "IVA (BTW) incl.",
      payBtn: IS_SANDBOX ? "Probar pago →" : "Pagar ahora →",
      paySubBtn: IS_SANDBOX ? "Probar suscripción →" : "Suscribirme →",
      unavailable: "Próximamente",
      items: [
        {
          key: "singleLesson",
          badge: "1 a 1",
          title: "Clase individual 1 a 1",
          desc: "Una sesión personal online de 60 minutos con Liana (A1–B2).",
          meta: "Pago único",
          type: "one_time",
          highlight: false,
        },
        {
          key: "pack5",
          badge: "Ahorras €20",
          title: "Bono de 5 clases (1 a 1)",
          desc: "Cinco clases personales de 60 minutos con Liana (€41 por clase).",
          meta: "Pago único",
          type: "one_time",
          highlight: true,
        },
        {
          key: "pack10",
          badge: "Mejor precio · −€60",
          title: "Bono de 10 clases (1 a 1)",
          desc: "Diez clases personales de 60 minutos con Liana (€39 por clase).",
          meta: "Pago único",
          type: "one_time",
          highlight: false,
        },
        {
          key: "speakingClub",
          badge: "Grupo reducido",
          title: "Club de conversación (B1–B2)",
          desc: "4 sesiones semanales de 75 minutos al mes (máx. 6 personas).",
          meta: "Suscripción mensual",
          type: "recurring",
          highlight: false,
        },
        {
          key: "premiumMonthly",
          badge: "Membresía",
          title: "Inside Languages Premium",
          desc: "Todas las lecciones interactivas de 8 pasos + entrenador completo de verbos.",
          meta: "Suscripción mensual",
          type: "recurring",
          highlight: false,
        },
        {
          key: "premiumYearly",
          badge: "2 meses gratis",
          title: "Premium — Plan anual",
          desc: "Todo un año de lecciones interactivas y entrenador (ahorras €39).",
          meta: "Suscripción anual",
          type: "recurring",
          highlight: true,
        },
      ],
      successBadge: IS_SANDBOX ? "Prueba completada" : "Pago confirmado",
      successTitle: IS_SANDBOX ? "¡Prueba de pago en Sandbox completada!" : "¡Gracias por unirte a Inside Languages!",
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

  function renderCheckoutPreview(lang) {
    const grid = document.getElementById("checkout-grid");
    if (!grid) return;
    const t = TEXT[lang] || TEXT.en;
    document.title = t.pageTitle;

    const setEl = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setEl("checkout-eyebrow", t.eyebrow);
    setEl("checkout-title", t.title);
    setEl("checkout-lead", t.lead);
    setEl("sandbox-title", t.sandboxBannerTitle);
    setEl("sandbox-body", t.sandboxBannerBody);
    setEl("sandbox-tail", t.sandboxBannerTail);
    setEl("consent-prefix", t.consentPrefix);
    setEl("consent-link", t.consentLink);
    setEl("consent-suffix", t.consentSuffix);
    setEl("checkout-consent-msg", t.consentWarn);

    const sandboxBanner = document.getElementById("sandbox-banner");
    if (sandboxBanner) sandboxBanner.hidden = !IS_SANDBOX;

    const consentBox = document.getElementById("checkout-consent-box");
    const consentCheck = document.getElementById("checkout-eu-consent");
    const consentMsg = document.getElementById("checkout-consent-msg");

    grid.innerHTML = t.items
      .map((item) => {
        const cfg = PRODUCTS[item.key] || {};
        const url = IS_SANDBOX ? cfg.sandboxUrl : cfg.liveUrl;
        const price = cfg.priceEur ? `€${cfg.priceEur}` : "—";
        const unitLabel =
          item.key === "speakingClub" || item.key === "premiumMonthly"
            ? lang === "ru"
              ? "/ мес"
              : lang === "es"
              ? "/ mes"
              : "/ mo"
            : item.key === "premiumYearly"
            ? lang === "ru"
              ? "/ год"
              : lang === "es"
              ? "/ año"
              : "/ yr"
            : "";
        const btnLabel = item.type === "recurring" ? t.paySubBtn : t.payBtn;
        const cls = item.highlight ? "checkout-item checkout-item--highlight" : "checkout-item";
        const btnCls = item.highlight ? "btn btn--coral checkout-item__btn" : "btn btn--primary checkout-item__btn";

        const actionHtml = url
          ? `<a class="${btnCls}" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" data-checkout-link="${escapeHtml(item.key)}">${escapeHtml(btnLabel)}</a>`
          : `<button class="btn btn--outline checkout-item__btn" type="button" disabled>${escapeHtml(t.unavailable)}</button>`;

        return `
          <article class="${cls}">
            <div>
              <span class="program-card__badge">${escapeHtml(item.badge)}</span>
              <h2 class="checkout-item__title">${escapeHtml(item.title)}</h2>
              <p class="checkout-item__desc">${escapeHtml(item.desc)}</p>
              <div class="checkout-item__price">${escapeHtml(price)}${escapeHtml(unitLabel)}</div>
              <span class="checkout-item__meta">${escapeHtml(item.meta)} · ${escapeHtml(t.vatIncl)}</span>
            </div>
            ${actionHtml}
          </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-checkout-link]").forEach((link) => {
      link.addEventListener("click", (e) => {
        if (consentCheck && !consentCheck.checked) {
          e.preventDefault();
          if (consentBox) consentBox.classList.add("is-warning");
          if (consentMsg) consentMsg.hidden = false;
          consentCheck.focus();
          return;
        }
        if (window.IL_SHELL && typeof window.IL_SHELL.trackEvent === "function") {
          window.IL_SHELL.trackEvent("checkout_click", {
            product: link.getAttribute("data-checkout-link") || "",
            mode: IS_SANDBOX ? "sandbox" : "live",
            language: lang,
          });
        }
      });
    });

    if (consentCheck) {
      consentCheck.onchange = () => {
        if (consentCheck.checked) {
          if (consentBox) consentBox.classList.remove("is-warning");
          if (consentMsg) consentMsg.hidden = true;
        }
      };
    }
  }

  function renderSuccessPage(lang) {
    const badge = document.getElementById("success-badge");
    if (!badge) return;
    const t = TEXT[lang] || TEXT.en;
    document.title = `${t.successTitle} — Inside Languages`;
    badge.textContent = t.successBadge;
    const setEl = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setEl("success-title", t.successTitle);
    setEl("success-body", t.successBody);
    setEl("success-btn-trainer", t.btnTrainer);
    setEl("success-btn-lesson", t.btnLesson);
    setEl("success-btn-home", t.btnHome);
    const homeBtn = document.getElementById("success-btn-home");
    if (homeBtn) homeBtn.setAttribute("href", lang === "en" ? "/" : `/${lang}/`);
  }

  function render(lang) {
    renderCheckoutPreview(lang);
    renderSuccessPage(lang);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const lang = window.IL_SHELL ? window.IL_SHELL.getLang() : "en";
    render(lang);
    if (window.IL_SHELL) {
      window.IL_SHELL.onLangChange((nextLang) => render(nextLang));
    }
  });
})();
