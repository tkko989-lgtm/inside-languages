/**
 * Inside Languages — Trilingual (EN / RU / ES) Netherlands (NL) + EU/EEA Legal Content
 * Hydrates Dutch company fields from window.INSIDE_LANGUAGES_CONFIG.legal across all 4 legal pages.
 */
(() => {
  const CONFIG = window.INSIDE_LANGUAGES_CONFIG || {};
  const L = Object.assign(
    {
      companyName: "[Legal Company Name — Inside Languages]",
      tradeName: "Inside Languages",
      kvkNumber: "[KvK Number — Netherlands]",
      btwNumber: "[BTW / VAT ID — or KOR exempt]",
      address: "[Registered Business Address, Netherlands]",
      country: "The Netherlands",
      email: "hello@inside-languages.com",
      lastUpdated: "2026-12-17",
    },
    CONFIG.legal || {}
  );

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const E = {
    company: esc(L.companyName),
    trade: esc(L.tradeName),
    kvk: esc(L.kvkNumber),
    btw: esc(L.btwNumber),
    addr: esc(L.address),
    email: esc(L.email),
    updated: esc(L.lastUpdated),
  };

  const DOCS = {
    "aviso-legal": {
      en: {
        title: "Legal Notice (Bedrijfsgegevens)",
        meta: `Jurisdiction: The Netherlands & EU/EEA · Last updated: ${E.updated}`,
        html: `
          <h2>1. Company Information (Art. 3:15d Dutch Civil Code &amp; EU Directive 2000/31/EC)</h2>
          <table class="legal-table">
            <tbody>
              <tr><th>Legal Entity</th><td>${E.company}</td></tr>
              <tr><th>Trade Name</th><td>${E.trade}</td></tr>
              <tr><th>Chamber of Commerce (KvK)</th><td>${E.kvk}</td></tr>
              <tr><th>VAT / BTW ID</th><td>${E.btw}</td></tr>
              <tr><th>Registered Address</th><td>${E.addr}</td></tr>
              <tr><th>Contact Email</th><td><a href="mailto:${E.email}">${E.email}</a></td></tr>
              <tr><th>Website</th><td>https://inside-languages.com/</td></tr>
            </tbody>
          </table>
          <h2>2. Nature of Services</h2>
          <p>Inside Languages is an independent online language school operating from the Netherlands for learners across Europe and worldwide. We provide 1-on-1 Spanish coaching (A1–B2), B1–B2 speaking clubs, context-based courses, and free online practice tools led by Liana (DELE C1 certified linguist).</p>
          <p>Inside Languages is not an accredited Instituto Cervantes examination center and does not conduct official DELE or SIELE examinations.</p>
          <h2>3. Intellectual Property</h2>
          <p>All original texts, lesson breakdowns, verb trainer exercises, graphics, logos, and teaching materials published on inside-languages.com are protected by Dutch and EU copyright law. Personal study use is welcome; commercial reproduction or redistribution requires prior written permission.</p>
          <h2>4. Liability &amp; External Links</h2>
          <p>We keep all website content accurate and up to date, without guaranteeing uninterrupted availability. External links (such as YouTube and Instagram) lead to third-party platforms governed by their own terms and privacy policies.</p>
        `,
      },
      ru: {
        title: "Правовая информация (Нидерланды / ЕС)",
        meta: `Юрисдикция: Нидерланды и ЕС/ЕЭЗ · Обновлено: ${E.updated}`,
        html: `
          <h2>1. Реквизиты компании (ст. 3:15d ГК Нидерландов и Директива ЕС 2000/31/EC)</h2>
          <table class="legal-table">
            <tbody>
              <tr><th>Юридическое лицо</th><td>${E.company}</td></tr>
              <tr><th>Торговое название</th><td>${E.trade}</td></tr>
              <tr><th>Номер KvK (Нидерланды)</th><td>${E.kvk}</td></tr>
              <tr><th>Номер НДС / BTW</th><td>${E.btw}</td></tr>
              <tr><th>Юридический адрес</th><td>${E.addr}</td></tr>
              <tr><th>Электронная почта</th><td><a href="mailto:${E.email}">${E.email}</a></td></tr>
              <tr><th>Веб-сайт</th><td>https://inside-languages.com/</td></tr>
            </tbody>
          </table>
          <h2>2. Характер услуг</h2>
          <p>Inside Languages — независимая онлайн-школа испанского языка, работающая от имени компании в Нидерландах для учеников по всей Европе и миру. Мы проводим индивидуальные занятия (A1–B2), разговорные клубы B1–B2, курсы в контексте и предоставляем бесплатные интерактивные тренажёры с Лианой (лингвист, сертификат DELE C1).</p>
          <p>Inside Languages не является аккредитованным экзаменационным центром Instituto Cervantes и не принимает официальные экзамены DELE или SIELE.</p>
          <h2>3. Интеллектуальная собственность</h2>
          <p>Все авторские тексты, уроки, тренажёры глаголов, дизайн, логотип и учебные материалы на сайте inside-languages.com защищены законодательством Нидерландов и ЕС об авторском праве. Материалы предназначены для личного обучения; коммерческое копирование запрещено без письменного согласия.</p>
          <h2>4. Ответственность и внешние ссылки</h2>
          <p>Мы поддерживаем точность и актуальность материалов, но не гарантируем абсолютную бесперебойность работы сторонних сервисов. Внешние ссылки (YouTube, Instagram) ведут на сторонние платформы со своими правилами.</p>
        `,
      },
      es: {
        title: "Aviso Legal (Países Bajos / UE)",
        meta: `Jurisdicción: Países Bajos y UE/EEE · Última actualización: ${E.updated}`,
        html: `
          <h2>1. Datos identificativos (Art. 3:15d Código Civil neerlandés y Directiva UE 2000/31/CE)</h2>
          <table class="legal-table">
            <tbody>
              <tr><th>Titular / Empresa</th><td>${E.company}</td></tr>
              <tr><th>Nombre comercial</th><td>${E.trade}</td></tr>
              <tr><th>Registro Mercantil (KvK)</th><td>${E.kvk}</td></tr>
              <tr><th>NIF-IVA / BTW</th><td>${E.btw}</td></tr>
              <tr><th>Domicilio social</th><td>${E.addr}</td></tr>
              <tr><th>Correo electrónico</th><td><a href="mailto:${E.email}">${E.email}</a></td></tr>
              <tr><th>Sitio web</th><td>https://inside-languages.com/</td></tr>
            </tbody>
          </table>
          <h2>2. Actividad y alcance</h2>
          <p>Inside Languages es una escuela online independiente de español operada desde los Países Bajos para estudiantes de toda Europa y el mundo. Ofrecemos clases 1 a 1 (A1–B2), clubes de conversación B1–B2, cursos en contexto y herramientas gratuitas guiadas por Liana (lingüista con certificado DELE C1).</p>
          <p>Inside Languages no es un centro examinador acreditado del Instituto Cervantes ni realiza exámenes oficiales DELE o SIELE.</p>
          <h2>3. Propiedad intelectual</h2>
          <p>Todos los textos originales, lecciones, ejercicios del entrenador de verbos, diseño y logotipos de inside-languages.com están protegidos por la normativa neerlandesa y europea de propiedad intelectual. Se permite el uso personal de estudio; la reproducción comercial requiere autorización escrita previa.</p>
          <h2>4. Responsabilidad y enlaces externos</h2>
          <p>Cuidamos la exactitud y disponibilidad del sitio web. Los enlaces externos (como YouTube o Instagram) remiten a plataformas de terceros con sus propias políticas.</p>
        `,
      },
    },

    privacidad: {
      en: {
        title: "Privacy Policy (EU GDPR / Dutch AVG)",
        meta: `Controller: ${E.company} (The Netherlands) · Last updated: ${E.updated}`,
        html: `
          <h2>1. Data Controller</h2>
          <p><strong>${E.company}</strong> (${E.trade}), registered in the Netherlands (KvK: ${E.kvk}, Address: ${E.addr}), is the data controller under the EU General Data Protection Regulation (GDPR / Regulation (EU) 2016/679) and the Dutch GDPR Implementation Act (Uitvoeringswet AVG). Privacy inquiries: <a href="mailto:${E.email}">${E.email}</a>.</p>
          <h2>2. What Personal Data We Collect &amp; Why</h2>
          <ul>
            <li><strong>Intro Call / Contact Form:</strong> Your name, contact details (email or Telegram), preferred program, Spanish level, and optional learning goal. Purpose: replying to your request and scheduling your intro call. Legal basis: your explicit consent (Art. 6(1)(a) GDPR) and pre-contractual steps at your request (Art. 6(1)(b) GDPR).</li>
            <li><strong>Waitlist (Premium &amp; Lesson Packs):</strong> Your name, email address, products of interest, Spanish level, and optional message. Purpose: notifying you when Inside Languages Premium / Lesson Packs launch and sending the related early-bird offer. Legal basis: your explicit consent (Art. 6(1)(a) GDPR), which you can withdraw anytime via <a href="mailto:${E.email}">${E.email}</a> or by replying to any email.</li>
            <li><strong>Essential Technical Delivery (Cloudflare):</strong> Standard network request metadata (such as IP address and security headers) processed transiently to serve pages securely and block abuse. Legal basis: legitimate interest in website security (Art. 6(1)(f) GDPR).</li>
            <li><strong>Optional Google Analytics 4 (Strictly Opt-In):</strong> Only loaded if you explicitly click <em>Accept analytics</em> in our cookie banner (with IP anonymization and zero ad tracking). Legal basis: explicit prior consent (Art. 6(1)(a) GDPR).</li>
            <li><strong>Browser-Only Study Progress:</strong> Your chosen language, cookie preference, Verb Trainer vocabulary, and video lesson progress are stored strictly in your own browser (<code>localStorage</code>) and are never sent to our servers.</li>
            <li><strong>Zero Third-Party Font Tracking:</strong> Website fonts are self-hosted directly on inside-languages.com.</li>
          </ul>
          <h2>3. Data Processors &amp; International Transfers</h2>
          <p>We do not sell your personal data. Trusted processors used strictly to operate the site include Cloudflare (hosting, security &amp; email routing), Gmail/Google Workspace (receiving your inquiry email), Google Ireland Ltd (GA4 only if you opt in), and YouTube Privacy-Enhanced Mode (<code>youtube-nocookie.com</code> only when you click play on a video). Where data is transferred outside the EEA, EU Standard Contractual Clauses (SCCs) or the EU–US Data Privacy Framework apply.</p>
          <h2>4. Retention Periods</h2>
          <p>Intro-call inquiry emails are deleted within 12 months if you do not become a student. Waitlist data is deleted at the latest 12 months after the product launch, or immediately when you withdraw consent. If you enroll in paid classes, invoicing records are kept for 7 years as required by Dutch tax law. You can clear browser-local progress at any time in your browser settings.</p>
          <h2>5. Your GDPR / AVG Rights</h2>
          <p>Under Articles 15–22 GDPR, you have the right to access, rectify, erase, restrict, or port your personal data, object to processing, and withdraw consent at any time without affecting prior lawful processing. Email <a href="mailto:${E.email}">${E.email}</a> — we respond within 30 days.</p>
          <h2>6. Right to Lodge a Complaint</h2>
          <p>You may file a complaint with the Dutch Data Protection Authority (<strong>Autoriteit Persoonsgegevens</strong>, autoriteitpersoonsgegevens.nl) or with the supervisory authority in your own EU/EEA country of residence (for example, the AEPD in Spain).</p>
        `,
      },
      ru: {
        title: "Политика конфиденциальности (GDPR / AVG)",
        meta: `Оператор: ${E.company} (Нидерланды) · Обновлено: ${E.updated}`,
        html: `
          <h2>1. Оператор персональных данных</h2>
          <p><strong>${E.company}</strong> (${E.trade}), зарегистрированная в Нидерландах (KvK: ${E.kvk}, адрес: ${E.addr}), является оператором данных в соответствии с Регламентом ЕС GDPR (2016/679) и законом Нидерландов AVG (Uitvoeringswet AVG). Связь по вопросам приватности: <a href="mailto:${E.email}">${E.email}</a>.</p>
          <h2>2. Какие данные мы собираем и зачем</h2>
          <ul>
            <li><strong>Форма записи на встречу:</strong> твоё имя, контакт (email или Telegram), выбранный формат, уровень испанского и цель. Цель: ответить на заявку и согласовать время встречи. Основание: твоё согласие (ст. 6(1)(a) GDPR) и преддоговорной запрос (ст. 6(1)(b) GDPR).</li>
            <li><strong>Лист ожидания (Premium и пакеты уроков):</strong> твоё имя, email, интересующие продукты, уровень испанского и необязательное сообщение. Цель: уведомить тебя о запуске Inside Languages Premium / пакетов уроков и отправить соответствующее предложение раннего доступа. Основание: твоё согласие (ст. 6(1)(a) GDPR), которое ты можешь отозвать в любой момент через <a href="mailto:${E.email}">${E.email}</a> или ответив на любое письмо.</li>
            <li><strong>Техническая работа сайта (Cloudflare):</strong> базовые сетевые данные запроса для безопасной доставки сайта и защиты от спама. Основание: законный интерес в безопасности (ст. 6(1)(f) GDPR).</li>
            <li><strong>Google Analytics 4 (строго по согласию):</strong> скрипт аналитики вообще не загружается, пока ты явно не нажмёшь <em>Принять аналитику</em> (без рекламных трекеров). Основание: предварительное согласие (ст. 6(1)(a) GDPR).</li>
            <li><strong>Локальный прогресс в браузере:</strong> выбранный язык, выбор cookie, словарь тренажёра глаголов и прогресс урока хранятся только в твоём браузере (<code>localStorage</code>) и не передаются на наш сервер.</li>
            <li><strong>Локальные шрифты:</strong> шрифты размещены прямо на inside-languages.com и не передают IP-адрес в Google Fonts.</li>
          </ul>
          <h2>3. Получатели и передача данных</h2>
          <p>Мы не продаём персональные данные. Для работы сайта используются только необходимые сервисы: Cloudflare (хостинг и пересылка писем), Gmail/Google Workspace (получение твоей заявки), Google Ireland Ltd (GA4 — только после согласия) и YouTube в приватном режиме (<code>youtube-nocookie.com</code> — только после нажатия Play). При передаче за пределы ЕЭЗ применяются Стандартные договорные положения ЕС (SCC) или EU–US Data Privacy Framework.</p>
          <h2>4. Сроки хранения</h2>
          <p>Заявки на встречу удаляются в течение 12 месяцев, если обучение не началось. Данные из листа ожидания удаляются не позднее чем через 12 месяцев после запуска продукта или сразу после отзыва твоего согласия. Бухгалтерские документы по оплаченным занятиям хранятся 7 лет согласно налоговому законодательству Нидерландов.</p>
          <h2>5. Твои права по GDPR / AVG</h2>
          <p>Ты имеешь право запросить доступ, исправление, удаление, ограничение или перенос своих данных, а также отозвать согласие в любой момент. Напиши на <a href="mailto:${E.email}">${E.email}</a> — мы ответим в течение 30 дней.</p>
          <h2>6. Право на жалобу</h2>
          <p>Ты вправе обратиться в надзорный орган Нидерландов (<strong>Autoriteit Persoonsgegevens</strong>, autoriteitpersoonsgegevens.nl) или в орган по защите данных твоей страны проживания в ЕС/ЕЭЗ (например, AEPD в Испании).</p>
        `,
      },
      es: {
        title: "Política de Privacidad (RGPD UE / AVG Países Bajos)",
        meta: `Responsable: ${E.company} (Países Bajos) · Última actualización: ${E.updated}`,
        html: `
          <h2>1. Responsable del tratamiento</h2>
          <p><strong>${E.company}</strong> (${E.trade}), registrada en los Países Bajos (KvK: ${E.kvk}, dirección: ${E.addr}), es la responsable del tratamiento conforme al Reglamento General de Protección de Datos de la UE (RGPD 2016/679) y la ley neerlandesa AVG (Uitvoeringswet AVG). Contacto de privacidad: <a href="mailto:${E.email}">${E.email}</a>.</p>
          <h2>2. Datos que tratamos y finalidad</h2>
          <ul>
            <li><strong>Formulario de contacto / charla gratuita:</strong> tu nombre, contacto (email o Telegram), programa, nivel y objetivo. Finalidad: responder a tu consulta y concertar la charla. Base jurídica: tu consentimiento expreso (art. 6.1.a RGPD) y medidas precontractuales a petición tuya (art. 6.1.b RGPD).</li>
            <li><strong>Lista de espera (Premium y bonos de clases):</strong> tu nombre, correo electrónico, productos de interés, nivel de español y mensaje opcional. Finalidad: avisarte cuando lancemos Inside Languages Premium / los bonos de clases y enviarte la oferta inicial correspondiente. Base jurídica: tu consentimiento expreso (art. 6.1.a RGPD), que puedes retirar en cualquier momento escribiendo a <a href="mailto:${E.email}">${E.email}</a> o respondiendo a cualquier correo.</li>
            <li><strong>Seguridad y entrega técnica (Cloudflare):</strong> metadatos técnicos imprescindibles para servir la web de forma segura y evitar abusos. Base: interés legítimo (art. 6.1.f RGPD).</li>
            <li><strong>Google Analytics 4 opcional (estrictamente opt-in):</strong> no se carga ningún script de Google salvo que pulses explícitamente <em>Aceptar analítica</em> (sin rastreadores publicitarios). Base: consentimiento previo (art. 6.1.a RGPD).</li>
            <li><strong>Progreso guardado solo en tu navegador:</strong> el idioma, tu preferencia de cookies, tu vocabulario del entrenador y el progreso de la lección se guardan únicamente en tu navegador (<code>localStorage</code>) y no se envían a ninguna base de datos nuestra.</li>
            <li><strong>Fuentes alojadas localmente:</strong> las tipografías se sirven desde inside-languages.com sin enviar tu IP a Google Fonts.</li>
          </ul>
          <h2>3. Encargados y transferencias internacionales</h2>
          <p>No vendemos tus datos. Utilizamos únicamente proveedores necesarios: Cloudflare (alojamiento, seguridad y enrutamiento de correo), Gmail/Google Workspace (recepción de consultas), Google Ireland Ltd (GA4 solo si das consentimiento) y YouTube en modo de privacidad mejorada (<code>youtube-nocookie.com</code> solo al pulsar reproducir). Cualquier transferencia fuera del EEE cuenta con Cláusulas Contractuales Tipo (SCC) o el Marco de Privacidad de Datos UE–EE. UU.</p>
          <h2>4. Plazos de conservación</h2>
          <p>Los correos de consulta se eliminan en un máximo de 12 meses si no se contratan clases. Los datos de la lista de espera se eliminan como máximo 12 meses después del lanzamiento del producto, o de inmediato si retiras tu consentimiento. En caso de servicios facturados, los registros fiscales se conservan 7 años conforme a la legislación fiscal de los Países Bajos.</p>
          <h2>5. Tus derechos RGPD / AVG</h2>
          <p>Puedes ejercer los derechos de acceso, rectificación, supresión, limitación, portabilidad, oposición y retirada del consentimiento en cualquier momento escribiendo a <a href="mailto:${E.email}">${E.email}</a> (plazo de respuesta: 30 días).</p>
          <h2>6. Autoridad de control</h2>
          <p>Puedes presentar una reclamación ante la autoridad neerlandesa (<strong>Autoriteit Persoonsgegevens</strong>, autoriteitpersoonsgegevens.nl) o ante la autoridad de protección de datos de tu país de residencia en la UE/EEE (por ejemplo, la AEPD en España).</p>
        `,
      },
    },

    cookies: {
      en: {
        title: "Cookie Policy (Dutch Art. 11.7a Tw & EU ePrivacy)",
        meta: `Strict prior opt-in · Zero ad trackers · Last updated: ${E.updated}`,
        html: `
          <h2>1. How This Website Uses Cookies &amp; Browser Storage</h2>
          <p>In accordance with Article 11.7a of the Dutch Telecommunications Act (Telecommunicatiewet) and the EU ePrivacy Directive, <strong>no analytics or third-party tracking scripts load until you explicitly click "Accept analytics"</strong>. Website fonts are self-hosted locally, and YouTube videos use privacy-enhanced click-to-play embeds (<code>youtube-nocookie.com</code>).</p>
          <div class="legal-consent-box" id="legal-cookie-status-box">
            <div><strong>Current preference:</strong> <span id="legal-cookie-status">Checking...</span></div>
            <button type="button" class="btn btn--primary btn--sm" data-open-cookies>Change / Withdraw Consent</button>
          </div>
          <h2>2. Exact Overview of Storage &amp; Optional Cookies</h2>
          <table class="legal-table">
            <thead><tr><th>Name</th><th>Type</th><th>Purpose</th><th>Duration</th></tr></thead>
            <tbody>
              <tr><td><code>il_lang</code></td><td>Essential (localStorage)</td><td>Remembers your chosen interface language (EN / RU / ES)</td><td>Until cleared</td></tr>
              <tr><td><code>il_analytics_consent</code></td><td>Essential (localStorage)</td><td>Remembers your cookie choice (granted or denied)</td><td>Until cleared</td></tr>
              <tr><td><code>il_my_vocab_v1</code></td><td>Essential (localStorage)</td><td>Saves your personal Spanish vocabulary bank locally</td><td>Until cleared</td></tr>
              <tr><td><code>il_lesson_progress_v1</code></td><td>Essential (localStorage)</td><td>Saves your 8-step video lesson progress locally</td><td>Until cleared</td></tr>
              <tr><td><code>_ga</code>, <code>_ga_*</code></td><td>Optional Analytics (Google Analytics 4)</td><td>Aggregated lesson &amp; page usage statistics — <strong>only set if you click Accept analytics</strong></td><td>Up to 14 months (cleared on withdrawal)</td></tr>
            </tbody>
          </table>
          <h2>3. Third-Party Video Embeds</h2>
          <p>Embedded YouTube lessons are loaded only when you click play, via <code>www.youtube-nocookie.com</code>. No YouTube cookies are placed on initial page load.</p>
        `,
      },
      ru: {
        title: "Политика файлов cookie (Нидерланды / ЕС)",
        meta: `Строгое предварительное согласие · Без рекламы · Обновлено: ${E.updated}`,
        html: `
          <h2>1. Как сайт использует cookie и локальное хранилище</h2>
          <p>В соответствии со ст. 11.7a Закона Нидерландов о телекоммуникациях и Директивой ЕС ePrivacy <strong>никакие скрипты аналитики не загружаются, пока ты явно не нажмёшь «Принять аналитику»</strong>. Шрифты размещены локально на нашем сервере, а видео YouTube загружаются только после нажатия Play через <code>youtube-nocookie.com</code>.</p>
          <div class="legal-consent-box" id="legal-cookie-status-box">
            <div><strong>Текущий выбор:</strong> <span id="legal-cookie-status">Проверка...</span></div>
            <button type="button" class="btn btn--primary btn--sm" data-open-cookies>Изменить / отозвать согласие</button>
          </div>
          <h2>2. Полный список хранилища и необязательных cookie</h2>
          <table class="legal-table">
            <thead><tr><th>Название</th><th>Тип</th><th>Назначение</th><th>Срок</th></tr></thead>
            <tbody>
              <tr><td><code>il_lang</code></td><td>Необходимый (localStorage)</td><td>Сохраняет выбранный язык сайта (EN / RU / ES)</td><td>До очистки браузера</td></tr>
              <tr><td><code>il_analytics_consent</code></td><td>Необходимый (localStorage)</td><td>Запоминает твой выбор по cookie</td><td>До очистки браузера</td></tr>
              <tr><td><code>il_my_vocab_v1</code></td><td>Необходимый (localStorage)</td><td>Хранит твой личный словарь испанских фраз в браузере</td><td>До очистки браузера</td></tr>
              <tr><td><code>il_lesson_progress_v1</code></td><td>Необходимый (localStorage)</td><td>Сохраняет прогресс в интерактивном уроке</td><td>До очистки браузера</td></tr>
              <tr><td><code>_ga</code>, <code>_ga_*</code></td><td>Необязательная аналитика (GA4)</td><td>Обезличенная статистика посещений — <strong>только после нажатия «Принять аналитику»</strong></td><td>До 14 мес. (удаляются при отзыве)</td></tr>
            </tbody>
          </table>
          <h2>3. Встроенные видео YouTube</h2>
          <p>Видеоуроки YouTube подключаются только по клику на воспроизведение через приватный домен <code>www.youtube-nocookie.com</code>.</p>
        `,
      },
      es: {
        title: "Política de Cookies (Países Bajos Art. 11.7a Tw y ePrivacy UE)",
        meta: `Opt-in estricto · Sin rastreadores publicitarios · Última actualización: ${E.updated}`,
        html: `
          <h2>1. Uso de cookies y almacenamiento local</h2>
          <p>Conforme al artículo 11.7a de la Ley neerlandesa de Telecomunicaciones y la Directiva europea ePrivacy, <strong>no se carga ningún script de analítica hasta que pulses explícitamente «Aceptar analítica»</strong>. Las fuentes se alojan en nuestro propio servidor y los vídeos de YouTube utilizan <code>youtube-nocookie.com</code> solo al pulsar reproducir.</p>
          <div class="legal-consent-box" id="legal-cookie-status-box">
            <div><strong>Preferencia actual:</strong> <span id="legal-cookie-status">Comprobando...</span></div>
            <button type="button" class="btn btn--primary btn--sm" data-open-cookies>Cambiar / retirar consentimiento</button>
          </div>
          <h2>2. Detalle de almacenamiento y cookies opcionales</h2>
          <table class="legal-table">
            <thead><tr><th>Nombre</th><th>Tipo</th><th>Finalidad</th><th>Duración</th></tr></thead>
            <tbody>
              <tr><td><code>il_lang</code></td><td>Esencial (localStorage)</td><td>Recuerda tu idioma elegido (EN / RU / ES)</td><td>Hasta borrado</td></tr>
              <tr><td><code>il_analytics_consent</code></td><td>Esencial (localStorage)</td><td>Guarda tu elección de cookies</td><td>Hasta borrado</td></tr>
              <tr><td><code>il_my_vocab_v1</code></td><td>Esencial (localStorage)</td><td>Guarda tu banco personal de vocabulario en tu navegador</td><td>Hasta borrado</td></tr>
              <tr><td><code>il_lesson_progress_v1</code></td><td>Esencial (localStorage)</td><td>Guarda tu progreso en la videolección interactiva</td><td>Hasta borrado</td></tr>
              <tr><td><code>_ga</code>, <code>_ga_*</code></td><td>Analítica opcional (GA4)</td><td>Estadísticas agregadas de uso — <strong>solo si pulsas Aceptar analítica</strong></td><td>Hasta 14 meses (se eliminan al retirar)</td></tr>
            </tbody>
          </table>
          <h2>3. Vídeos incrustados de YouTube</h2>
          <p>Los vídeos se cargan únicamente cuando haces clic para reproducirlos mediante <code>www.youtube-nocookie.com</code>.</p>
        `,
      },
    },

    condiciones: {
      en: {
        title: "General Terms & Conditions (Netherlands & EU)",
        meta: `Dutch Civil Code Book 6 & EU Directive 2011/83/EU · Last updated: ${E.updated}`,
        html: `
          <h2>1. Scope of Services</h2>
          <p>These General Terms apply to all online Spanish coaching (1-on-1 A1–B2), B1–B2 speaking clubs, context-based courses, and free online learning tools offered by <strong>${E.company}</strong> (${E.trade}) via inside-languages.com.</p>
          <h2>2. Intro Call &amp; Contract Formation</h2>
          <p>Requesting a free 20-minute intro call is completely non-binding and does not create any payment obligation. A paid agreement is formed only once both parties confirm the lesson format, schedule, and total price (including any applicable VAT/BTW) in writing.</p>
          <h2>3. EU 14-Day Right of Withdrawal (Herroepingsrecht)</h2>
          <p>Consumers residing in the EU/EEA have a statutory right to withdraw from a distance contract within <strong>14 calendar days</strong> without giving any reason, by emailing <a href="mailto:${E.email}">${E.email}</a>.</p>
          <ul>
            <li>If you explicitly request that live lessons begin within the 14-day withdrawal period, you pay only a proportionate amount for lessons already delivered before withdrawal; once a service is fully performed with your prior express consent, the withdrawal right expires.</li>
            <li>For self-paced digital course content supplied immediately upon your explicit prior consent and acknowledgment, the statutory withdrawal right expires once digital delivery begins.</li>
          </ul>
          <h2>4. Rescheduling &amp; Cancellations</h2>
          <p>1-on-1 sessions may be rescheduled free of charge with at least <strong>24 hours' advance notice</strong>. Late cancellations or no-shows may be counted as delivered unless otherwise agreed in writing.</p>
          <h2>5. Intellectual Property &amp; Fair Use</h2>
          <p>All course PDFs, exercises, verb drills, and lesson notes remain the intellectual property of Inside Languages and are licensed strictly for your personal study.</p>
          <h2>6. Complaints, Governing Law &amp; EU Consumer Protection</h2>
          <p>If you have any complaint, please contact <a href="mailto:${E.email}">${E.email}</a> — we aim to resolve every issue warmly and promptly within 14 days. (Note: the European Commission's legacy ODR platform was permanently discontinued on 20 July 2025.)</p>
          <p>These terms are governed by the <strong>laws of the Netherlands</strong>. In accordance with Article 6 of EU Regulation (EC) No 593/2008 (Rome I), this choice of law never deprives EU/EEA consumers of mandatory consumer protections granted by the laws of their country of habitual residence.</p>
        `,
      },
      ru: {
        title: "Общие условия оказания услуг (Нидерланды / ЕС)",
        meta: `ГК Нидерландов (кн. 6) и Директива ЕС 2011/83/EU · Обновлено: ${E.updated}`,
        html: `
          <h2>1. Область применения</h2>
          <p>Настоящие Общие условия распространяются на индивидуальные онлайн-занятия (A1–B2), разговорные клубы B1–B2, курсы в контексте и бесплатные интерактивные материалы, предоставляемые <strong>${E.company}</strong> (${E.trade}) через inside-languages.com.</p>
          <h2>2. Знакомство и заключение договора</h2>
          <p>Заявка на бесплатную 20-минутную встречу ни к чему тебя не обязывает и не требует оплаты. Платный договор заключается только после письменного подтверждения формата, расписания и итоговой стоимости (с учётом применимого НДС/BTW).</p>
          <h2>3. Право потребителя ЕС на отказ в течение 14 дней (Herroepingsrecht)</h2>
          <p>Потребители из ЕС/ЕЭЗ имеют законное право отказаться от дистанционного договора в течение <strong>14 календарных дней</strong> без объяснения причин, написав на <a href="mailto:${E.email}">${E.email}</a>.</p>
          <ul>
            <li>Если ты явно просишь начать живые уроки в течение 14-дневного срока, при отказе оплачивается только пропорциональная часть уже проведённых занятий; после полного оказания услуги с твоего предварительного согласия право отказа прекращается.</li>
            <li>Для цифровых материалов/курсов, доступ к которым открывается сразу по твоему явному предварительному согласию, право отказа прекращается с момента начала предоставления цифрового контента.</li>
          </ul>
          <h2>4. Перенос и отмена занятий</h2>
          <p>Индивидуальный урок можно бесплатно перенести, предупредив минимум за <strong>24 часа</strong>. При более поздней отмене занятие может считаться проведённым, если письменно не согласовано иное.</p>
          <h2>5. Интеллектуальная собственность</h2>
          <p>Все учебные материалы, PDF-конспекты и интерактивные задания принадлежат Inside Languages и предназначены исключительно для личного обучения.</p>
          <h2>6. Жалобы, применимое право и защита потребителей ЕС</h2>
          <p>По любым вопросам и претензиям пиши на <a href="mailto:${E.email}">${E.email}</a> — мы стараемся решить любой вопрос бережно и быстро в течение 14 дней. (Примечание: прежняя платформа ЕС ODR была закрыта 20 июля 2025 года.)</p>
          <p>К настоящим условиям применяется <strong>право Нидерландов</strong>. Согласно ст. 6 Регламента ЕС № 593/2008 (Рим I), это не лишает потребителей из ЕС/ЕЭЗ обязательной защиты, предусмотренной законодательством их страны проживания.</p>
        `,
      },
      es: {
        title: "Condiciones Generales (Países Bajos y UE)",
        meta: `Código Civil neerlandés (Libro 6) y Directiva UE 2011/83/UE · Última actualización: ${E.updated}`,
        html: `
          <h2>1. Objeto y alcance</h2>
          <p>Estas Condiciones Generales regulan las clases online de español (1 a 1, niveles A1–B2), clubes de conversación B1–B2, cursos en contexto y herramientas gratuitas ofrecidas por <strong>${E.company}</strong> (${E.trade}) en inside-languages.com.</p>
          <h2>2. Charla gratuita y contratación</h2>
          <p>Solicitar la charla gratuita de 20 minutos no implica compromiso ni obligación de pago. El contrato de servicios de pago se formaliza únicamente cuando ambas partes confirman por escrito el formato, horario y precio total (incluido el IVA/BTW aplicable).</p>
          <h2>3. Derecho legal de desistimiento en la UE (14 días)</h2>
          <p>Los consumidores residentes en la UE/EEE disponen de un plazo legal de <strong>14 días naturales</strong> para desistir de un contrato a distancia sin necesidad de justificación, escribiendo a <a href="mailto:${E.email}">${E.email}</a>.</p>
          <ul>
            <li>Si solicitas expresamente que las clases en directo comiencen durante el plazo de 14 días, solo abonarás la parte proporcional de las clases ya impartidas antes del desistimiento; una vez prestado íntegramente el servicio con tu consentimiento previo, el derecho expira.</li>
            <li>En contenidos digitales no prestados en soporte material cuyo acceso inmediato solicites expresamente con tu consentimiento previo, el derecho de desistimiento finaliza al iniciarse la descarga o acceso.</li>
          </ul>
          <h2>4. Cambios y cancelaciones</h2>
          <p>Las clases individuales pueden reprogramarse sin coste avisando con al menos <strong>24 horas de antelación</strong>. Las cancelaciones tardías podrán computarse como impartidas salvo acuerdo escrito en contrario.</p>
          <h2>5. Propiedad intelectual</h2>
          <p>Todos los materiales didácticos, PDF y herramientas interactivas son propiedad de Inside Languages y se licencian únicamente para uso personal de estudio.</p>
          <h2>6. Reclamaciones, ley aplicable y protección al consumidor en la UE</h2>
          <p>Para cualquier reclamación, escríbenos a <a href="mailto:${E.email}">${E.email}</a>; responderemos en un plazo máximo de 14 días. (Nota: la antigua plataforma europea ODR dejó de operar el 20 de julio de 2025.)</p>
          <p>Estas condiciones se rigen por la <strong>legislación de los Países Bajos</strong>. Conforme al artículo 6 del Reglamento (CE) n.º 593/2008 (Roma I), esta elección de ley nunca privará a los consumidores de la UE/EEE de las normas imperativas de protección vigentes en su país de residencia habitual.</p>
        `,
      },
    },
  };

  const STATUS_TEXT = {
    en: { granted: "Analytics accepted (Google Analytics 4 active)", denied: "Essential only (zero analytics scripts loaded)" },
    ru: { granted: "Аналитика принята (Google Analytics 4 активен)", denied: "Только необходимые (скрипты аналитики не загружены)" },
    es: { granted: "Analítica aceptada (Google Analytics 4 activo)", denied: "Solo esenciales (sin scripts de analítica)" },
  };

  function renderConsentStatus(lang) {
    const el = document.getElementById("legal-cookie-status");
    if (!el) return;
    const saved = localStorage.getItem("il_analytics_consent");
    const t = STATUS_TEXT[lang] || STATUS_TEXT.en;
    el.textContent = saved === "granted" ? t.granted : t.denied;
  }

  function renderDoc(lang) {
    const docKey = document.body.getAttribute("data-legal-page");
    const entry = DOCS[docKey] && (DOCS[docKey][lang] || DOCS[docKey].en);
    if (!entry) return;

    const titleEl = document.getElementById("legal-title");
    const metaEl = document.getElementById("legal-meta");
    const bodyEl = document.getElementById("legal-body");
    if (titleEl) titleEl.textContent = entry.title;
    if (metaEl) metaEl.textContent = entry.meta;
    if (bodyEl) bodyEl.innerHTML = entry.html;

    document.title = `${entry.title} — Inside Languages`;
    renderConsentStatus(lang);

    document.querySelectorAll("#legal-body [data-open-cookies]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (typeof window.IL_OPEN_COOKIE_SETTINGS === "function") {
          window.IL_OPEN_COOKIE_SETTINGS();
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const shell = window.IL_SHELL;
    const initialLang = shell ? shell.getLang() : "en";
    renderDoc(initialLang);
    if (shell && typeof shell.onLangChange === "function") {
      shell.onLangChange((lang) => renderDoc(lang));
    }
    window.addEventListener("il-consent-changed", () => {
      renderConsentStatus(shell ? shell.getLang() : "en");
    });
  });
})();
