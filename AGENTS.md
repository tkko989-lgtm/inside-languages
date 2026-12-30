# Inside Languages — Project Rules

## 1. Backup, Deploy & Status Workflow
- **Git + GitHub Backup:** Commit every change to `main` with a clear message and push to `origin` (`https://github.com/tkko989-lgtm/inside-languages`) right away. Add an annotated tag (`backup-YYYY-MM-DD` or suffix) on major live updates so rolling back is always a single step.
- **Cache Busting on Static Updates:** When editing `css/styles.css` or `js/*.js`, bump the `?v=...` query parameter in `index.html` before deploying to Cloudflare Workers Static Assets and purging the Cloudflare zone cache.
- **Status Board & Check Reminder:** Keep `project-status.md` updated after every milestone and end completed tasks with a short `📌 Status & Jouw Check` / `📌 Status & Your Check` block.

## 2. Strict Brand & Copy Rules (Liana)
- **Languages:** Trilingual (`EN` default, `RU`, `ES`). Match the language of whoever is speaking (Dutch/English for the husband; Russian for Liana).
- **Russian Tone:** Always use warm, friendly `"ты"` (never formal `"вы"`).
- **Approved Terminology:** Always use **`Everyday Spanish`** in English, **`Español real`** in Spanish (never *"Living Spanish"* / *"Español vivo"*), and in Russian use simply **`испанский`** (never *"живой испанский"* in site copy) and **`аутентичные испанские тексты`** (never *"живые испанские тексты"*).
- **Forbidden Claims:**
  - Never promise *"without rote memorization"* / *"без зубрёжки"* / *"sin memorización mecánica"*.
  - Never call Spanish *"heavy/hard"* (*"тяжёлый испанский"*).
  - Never offer **DELE exam preparation** (Liana holds a personal **DELE C1** certificate, not DELE examiner accreditation).
- **Verified Teacher Bio Facts:** Specialty **A1–B2**, **DELE C1** certificate, **MSLU linguistics degree (диплом МГЛУ)**, **7 years** teaching experience, **100+ students** aged **3 to 65**, polyglot, living in **Spain**.
- **Layout & Footer:** Keep the Hero without a top pill badge, keep the 3 trust columns side-by-side (`ES` 3rd column: *"Estructura clara y una comunidad que acompaña"*), and keep the EU legal footer (`© 2025–2026 Inside Languages` + `Aviso Legal · Política de Privacidad · Política de Cookies · Condiciones Generales`).

## 3. Technical & Safety Guardrails
- **Preserve Integrations:** Keep the ChatGPT Business Hub `<meta name="business-profile-verification" ...>` tag in `index.html`, keep GA4 **`G-CWRDSS1QDK`** with **EU Consent Mode v2** (`analytics_storage: "denied"` until accepted), and keep `Política de Cookies` reopening the cookie banner.
- **Never Submit Live Booking Form in Tests:** `/api/contact` sends live emails to both `tkko989@gmail.com` and `lianacorazon515@gmail.com` via Cloudflare Email Routing.
- **Clean Up Temp Deploy Files:** Delete temporary Cloudflare asset upload session/JWT files in `scratch/` right after deploying.

- **Shared Header & Footer Layout Contract (Mandatory on Every Subpage):** Every subpage (`/trainer/`, `/lessons/*/`, `/legal/*/`, and any future page) MUST reuse the exact shared header & footer markup from `index.html` (`<div class="container nav-bar">`, `<ul class="nav-links" id="nav-links">`, `class="lang-switch__btn"`, `nav-cta-desktop`, `.site-footer`, `.footer-legal`) and pass the automated `shared_shell_layout` check in `qc_inside_languages.py` before deploying.
