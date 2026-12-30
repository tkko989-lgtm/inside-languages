# Inside Languages — Project Status Board

> Live status tracker for [inside-languages.com](https://inside-languages.com/).
> Note: This repository is public — keep pricing strategy, revenue forecasts, and financial targets out of this file (stored separately in private planning notes).

## 1. Open for User Action / Check

- **Add real student reviews one by one:** Send each review (name + initial, optional level change like `A2 → B1`, result, quote, optional 1–5 rating, and confirmation of student permission) in any language. It will be translated into EN/RU/ES and added to `js/config.js`.
- **Decide public pricing:** Finalize prices for 1-on-1 lessons, lesson packs, and the Speaking Club subscription so they can be shown directly on the website.
- **Telegram handle:** Replace the placeholder Telegram handle in `js/config.js` (`isPlaceholder: true`) once the real channel/handle is ready.
- **Legal details:** Replace the `[KvK]`, `[BTW]`, `[Legal Company Name]`, and `[Registered Business Address]` placeholders in `js/config.js` so all 4 EU legal pages hydrate cleanly.
- **Teacher portrait photo:** Provide Liana's portrait at `/assets/liana-portrait.jpg` and set `teacherPortrait.enabled: true` in `js/config.js`.

## 2. Completed & Working Live

- **Mediterranean Atelier Cinematic Redesign (`backup-2026-12-30-mediterranean-atelier`):**
  - Launched Concept 1 (**The Mediterranean Atelier**) live across [`/`](https://inside-languages.com/), [`/ru/`](https://inside-languages.com/ru/), and [`/es/`](https://inside-languages.com/es/) via modular `css/atelier.css` + `js/atelier.js` + `assets/watercolor/*` (leaving all subpages `/trainer/`, `/videos/`, `/lessons/`, and `/legal/` untouched on shared `css/styles.css`).
  - Added full-bleed sunlit coastal watercolor hero loop (`loop-coast-panorama.mp4`) with WCAG-high-contrast veil, live phrase cycler, and above-the-fold 3-column glass trust bar.
  - Added trilingual 3-step **45-Second Pathfinder** diagnostic (`#pathfinder`) routing into `#book` or `#waitlist` alongside a borderless living Mediterranean arch (`loop-breakfast-shutters.mp4`).
  - Upgraded `#method` into a 2-tab **Taste-the-System Studio** (`Real Context Reader` + 3-prompt `Mini Verb Trainer`) beside the living patio notebook arch (`loop-patio-notebook.mp4`).
  - Upgraded `#programs` with bespoke watercolor headers (`art-coaching-patio.jpg`, `art-speaking-club.jpg`, `art-premium-library.jpg`) and live Pack (`Single / 5-Pack / 10-Pack`) & Billing (`Annual / Monthly`) toggles.
  - Added smart sticky quick-CTA bar (auto-hidden on Cookie Banner, `#pathfinder`, `#book`, and footer). Preserved animated 3D header logo (`e0573be`), `#about` animated emblem video, GA4 Consent Mode v2 (`G-CWRDSS1QDK`), ChatGPT Business Hub verification tag, JSON-LD Schema, and live `/api/contact` & `/api/waitlist` email routing.
  - Passed `SECURITY GATE: PASS` (0 findings), 12-page SEO/shell parity audit, Cloudflare Workers deploy (`c2263f09-1591-4cae-a1cf-c5fdda43ef0d`), cache purge, and IndexNow sync (`HTTP 200`).
  - Pre-redesign 5-second rollback baseline: Git tag `backup-2026-12-24-animated-header-logo` (`e0573be`) · Cloudflare Worker version `6c285b54-4956-44f1-9935-52565ffc6a68`.
  - **Hero Animation & Spacing Polish (`v=20261230c`):** Made the sunlit coastal watercolor hero animation vividly visible from the top of the page on mobile (`390×844`) and richer on desktop, tightened top breathing space above the headline (`~14px` mobile / `~24px` desktop), added instant mobile autoplay hygiene + opening settle bloom, and wired header logo clicks to smoothly return to `scrollY = 0` with a clean URL.
  - **Organized 3-Group Nav & Scroll-Activated Loops (`v=20261230d`):** Reorganized header links across EN/RU/ES into 3 clear groups (`Programs · Your Path | Method · Practice · Videos | About Liana · FAQ`) with aged-brass dividers, active-section scroll highlight, softened mobile pill-bar right fade, and strict scroll-start / scroll-stop playback for Hero, Pathfinder arch, Method arch, and `#about` brand emblem videos.
  - **Door-Free Window Loop & Zero-Flash Fluent Mobile Playback (`v=20261230e`):** Replaced the Pathfinder window loop with a new Google Flow `Omni 1.2 Flash` (`9:16`, `720p`, `8s`, Start=End Frame, watermarking OFF) door-free version (removed both inner wooden-and-glass French doors so curtains billow freely in the open archway). Re-encoded all 4 site MP4s with 1-second keyframes + `faststart` + pixel-exact frame-0 `<img>` posters underneath every `<video>`, removed fade-from-blank `.reveal` flashes, pre-buffered offscreen loops after Hero load, and switched to fluent scroll-in start / out-of-sight pause.
  - **Russian Terminology Update (`translations.js?v=20261230c`):** Replaced `"живой испанский"` / `"живые испанские тексты"` across Russian site copy with simply **`испанский`** and **`аутентичные испанские тексты`** (Hero: *"Твоё уютное место, где испанский складывается в простую систему."*, Method: *"Вместо сухих списков слов вне контекста мы разбираем аутентичные испанские тексты предложение за предложением..."*) and recorded the rule in `AGENTS.md`.
  - **Interactive Audio Listening (`4.3 Аудирование` in `/lessons/productividad-y-descanso/`):** Added 4 studio-normalized Spanish neural voice clips (`productividad-listen-01..04.mp3` — 2 female + 2 male voices) with custom play/pause, scrubbable progress bar, `1× / 0.8×` speed toggle, "Audio-only mode (hide text)" switch, and revealed full Spanish transcripts + linguist notes after answering.
  - **Strict EN / RU / ES Language Separation (`lesson-data.js?v=20261230e`, `video-guides-i18n.js?v=20261230b`, `site-shell.js?v=20261230c`):** Eliminated all cross-language leaks across `/lessons/productividad-y-descanso/`, `/videos/`, `/videos/driving-in-spain/`, `/videos/think-in-spanish-motherhood-rest/`, and `/trainer/`, plus `?lang=` URL sync on language switch.
  - **Upgraded Step 6 `Cuaderno interactivo` + Branded PDF Sheet (`practice.css?v=20261230b`, `lesson.js?v=20261230d`):** Added editable auto-saved video notes & questions directly in Step 6, rich saved-vocabulary cards with meanings + natural examples, quick jump links to Steps 1 / 3 / 4.6, one-click summary copy, and a dedicated clean A4 Inside Languages print/PDF sheet (`#workbook-print-sheet`) containing all 8 lesson expressions (`★` on starred phrases), personal practice texts, and ruled handwriting lines when blank. Also removed the `#original-edition` bottom-jump hash from Card 4 in `/videos/` so every driving study guide opens at the top of the page.
- **Full YouTube + Website AI-SEO System (`backup-2026-12-23-youtube-ai-seo`):**
  - Launched dedicated YouTube Video Library hub ([`/videos/`](https://inside-languages.com/videos/)) indexing all 4 long-form lessons (`HiUapmgAolk`, `kxv_lCVvhDU`, `l_4Qw5Oyvog`, `Pxc5zT5t38k`) and all 18 expression Shorts by topic.
  - Published static AI-indexable companion study guides for **Driving School in Spain** ([`/videos/driving-in-spain/`](https://inside-languages.com/videos/driving-in-spain/), 11 exact chapters + 8-block glossary + 6-scene virtual drive + FAQ) and **Think in Spanish Ep. 1** ([`/videos/think-in-spanish-motherhood-rest/`](https://inside-languages.com/videos/think-in-spanish-motherhood-rest/), 8 verified chapters + 5 phrase sets + connected story + FAQ).
  - Upgraded [`/lessons/productividad-y-descanso/`](https://inside-languages.com/lessons/productividad-y-descanso/) with static pre-rendered expressions, 11 verified video chapters, complete 8-expression glossary table, and `Clip` + `FAQPage` JSON-LD.
  - Upgraded `/`, `/ru/`, and `/es/` with an editorial 3-video showcase + all 4 `VideoObject` nodes (`Clip` + `SeekToAction`), added [`/video-sitemap.xml`](https://inside-languages.com/video-sitemap.xml), [`/llms-full.txt`](https://inside-languages.com/llms-full.txt), expanded AI crawler rules in [`/robots.txt`](https://inside-languages.com/robots.txt), and submitted all 8 canonical URLs via IndexNow.
- **Public pricing, Student Voices moved up with real anonymized quotes, Stripe Sandbox preview & IndexNow (`backup-2026-12-20-pricing-reviews-stripe-sandbox`):**
  - Transparent VAT-inclusive EUR prices displayed on `#programs` and `#waitlist` across `/`, `/ru/`, and `/es/` (`1-on-1`, lesson packs, Speaking Club, Premium).
  - Student Voices (`#reviews`) moved directly above `#programs` with the `100+` banner and Liana's 3 real anonymized student quotes (EU Omnibus/ACM compliant — zero invented reviews).
  - `noindex` Stripe Sandbox checkout preview (`/checkout-test/`) and confirmation page (`/checkout/success/`) added for safe end-to-end payment testing before live Stripe activation.
  - Public IndexNow verification key file hosted at site root and Russian waitlist consent wording polished.
- **Student Voices section + `100+` students stat banner (`EN` / `RU` / `ES`):**
  - Visible section at [inside-languages.com/#reviews](https://inside-languages.com/#reviews), [`/ru/#reviews`](https://inside-languages.com/ru/#reviews), and [`/es/#reviews`](https://inside-languages.com/es/#reviews).
  - Prominent **`100+`** banner highlighting that 100+ students have already learned Spanish with this method, taught personally by Liana (7 years of teaching, ages 3–65, A1–B2).
  - Review card grid ready to populate one real review at a time (initials avatar, name, level badge, result, optional star rating) plus an honest **"Studied with Liana?"** invitation card — zero placeholder or fake reviews.
  - Backup tag: `backup-2026-12-19-waitlist-reviews`.
- **Waitlist for Inside Languages Premium & 1-on-1 Lesson Packs (`#waitlist`, EN/RU/ES, `/api/waitlist`):**
  - Live waitlist section at [inside-languages.com/#waitlist](https://inside-languages.com/#waitlist), [`/ru/#waitlist`](https://inside-languages.com/ru/#waitlist), and [`/es/#waitlist`](https://inside-languages.com/es/#waitlist) for **Inside Languages Premium** (interactive video lessons + verb trainer) and **1-on-1 Lesson Packs** (5 or 10 lessons).
  - Server-side `/api/waitlist` Cloudflare Worker endpoint with validation, honeypot spam protection, GDPR/AVG consent, and updated Privacy Policy (EN/RU/ES).
  - Backup tag: `backup-2026-12-19-waitlist-reviews`.
- **Previously shipped site foundation:** Trilingual site (`/`, `/ru/`, `/es/`), Spanish Verb Trainer (`/trainer/`), first 8-step interactive video lesson (`/lessons/productividad-y-descanso/`), NL/EU legal pages, GA4 with Consent Mode v2, Cloudflare Email Routing booking form, and 3× daily automated QC.

## 3. Parked Ideas & Future Phases

- **Shop/Pricing page + Stripe (reminder Dec 29):** Direct online checkout for single lessons and lesson packs (with EU VAT/tax handling, invoicing, and digital withdrawal waiver).
- **Program application form (reminder Jan 12):** Application flow where students apply for small-group programs (such as Speaking Club) and Liana approves them.
- **Visible prices + booking calendar & online payment:** Display transparent rates and packs, add direct scheduling + Stripe checkout (Cal.com / Calendly + Stripe).
- **Speaking Club monthly subscription:** Recurring small-group subscription flow (max 6 students, weekly 75-min sessions).
- **"Spanish for Life in Spain" mini-courses (starting with Driving):** Dedicated landing page + waitlist built around the driving school YouTube lessons (then cita, NIE, renting).
- **8-week B1→B2 group program:** Structured small-group cohort combining course material and speaking club practice.
- **Referral partnerships:** Partner outreach with gestorías, relocation agencies, and driving schools.
- **Paid Telegram channel:** Optional subscription community for Russian-speaking learners.
- **Corporate & relocation lessons:** Group Spanish packages for relocated teams and professionals.
- **Second YouTube channel (Spanish taught in English for expats):** Separate channel under the Inside Languages brand; launch after 3 months of steady uploads on `@InsideLanguages` or with 8–10 videos banked first.
- **PDF workbooks (for the next channel):** Start as free email/Telegram lead magnets, then sell in bundles once the audience grows.
