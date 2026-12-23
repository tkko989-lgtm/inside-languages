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
