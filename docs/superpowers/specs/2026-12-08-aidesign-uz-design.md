# AIdesign (`aidesign.uz`) — Full Rebuild Design Specification

**Date:** 2026-12-08
**Owner:** Baxtiyorjon Sobirjonov (`AIdesign` / `aidesign.uz`)
**Status:** Ready for User Approval (Builder Check Completed)

---

## 1. Intent & Positioning

Rebuild `https://aidesign.uz/` from an unfinished solo Webflow freelancer template into **Aidesign** — a full-cycle **IT, Enterprise Systems, AI & Digital Growth Agency based in Andijan, Uzbekistan**, serving businesses across Andijan, the Fergana Valley, Uzbekistan/CIS, and international startup and enterprise clients.

The live site currently contains template leftovers (Italian designer biography, Italian privacy law `Legislative Decree 196/03`, placeholder Italian testimonials, empty `/work` and `/resources` pages, a `Lorem ipsum` `/eyecan` case study, duplicate `"Artificial intelligence design B2B B2C"` title tags, typos, and a 404 `/sitemap.xml`). Every single template artifact is removed and replaced with authentic agency positioning, a full 12-service catalog, 5 verified shipped projects, trilingual CMS-managed content (`uz`, `ru`, `en`), and modern SEO/GEO/AEO infrastructure.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
1. **Agency Authority & Conversion:** Position Aidesign clearly as an engineering-led IT and digital growth agency in Andijan with high-conversion inquiry paths (interactive project brief wizard -> `/api/lead` + Telegram `@aidesignpro` + phone `+998 88 900 02 03` + Cal.com `https://cal.com/aidesignpro/meeting`).
2. **Complete 12-Service Architecture (4 Pillars):** Every service gets both structured overview presence and a dedicated, deep, answer-first landing page in all three languages (`uz`, `ru`, `en`).
3. **Live CMS Manageability (EmDash v1.7 on Astro v7.4):** Services, Case Studies, Insights/Articles, Menus, Taxonomies, SEO panel metadata, Redirects, and Lead Submissions are managed through EmDash (`/_emdash/admin`) backed by Cloudflare D1 + R2, pre-populated via a validated `seed/seed.json`.
4. **Distinguished SEO / GEO / AEO:** Full trilingual crawlability (server-rendered HTML, reciprocal `hreflang` + `x-default`, self-referencing canonicals, XML sitemaps), rich SSR JSON-LD `@graph` (`Organization`/`LocalBusiness`/`ProfessionalService`, `WebSite`, `Service`, `FAQPage`, `CreativeWork`, `Article`, `BreadcrumbList`), and AI-agent discovery endpoints (`/robots.txt`, `/llms.txt`, `/llms-full.txt`, `/services.md`).
5. **High-Craft Design Engineering:** Architectural editorial aesthetic paired with purposeful, performance-budgeted **Tailwind CSS v4 + React v19.3 + Three.js + GSAP + Lenis**, achieving fast Core Web Vitals and full `prefers-reduced-motion` accessibility.
6. **GitHub + Cloudflare Deployment Readiness:** Complete `wrangler.jsonc`, `src/worker.ts`, EmDash/Astro Cloudflare config with `cacheCloudflare()`, and GitHub Actions CI/CD workflow (`.github/workflows/deploy.yml`).

### Non-Goals
- E-commerce checkout, payment processing, or online SaaS billing.
- Authenticated external client portal (only EmDash's built-in `/_emdash/admin` CMS panel).
- Paid-only Cloudflare Dynamic Workers sandboxed marketplace plugins (`LOADER` binding is omitted so the app deploys cleanly on Cloudflare Workers Free or Paid tiers).
- Invented client testimonials, fabricated case study metrics/ROI percentages, fake awards, or unverified client logos.

### Anti-Goals (Failure Conditions Even If Code Compiles)
- Generic "AI-slop" styling: violet/purple neon gradients, glowing orbs, spinning 3D blobs, or cluttered dark-mode glassmorphism cards.
- Blank or invisible content if JS fails or before scroll triggers fire (hurts Google, Yandex, AI crawlers, and reduced-motion users).
- Cyrillic typography falling back to system Arial/sans-serif (must use a font system with native Latin, Uzbek `oʻ`/`gʻ`, and Cyrillic support).
- Breaking `/_emdash/admin` by enabling Astro's `prefixDefaultLocale: true` or `routing: "prefix-always"`.
- Shipping any placeholder text, broken links, or duplicate/non-canonical URLs.

---

## 3. Verified Facts & Environment Constraints

### Verified Agency Anchor Facts (NAP & Channels)
- **Brand Name:** AIdesign (`aidesign.uz`)
- **Operator / Legal Notice Name:** AIdesign / Baxtiyorjon Sobirjonov
- **Founder / Lead:** Baxtiyorjon Sobirjonov
- **Office Address:** Bepayon ko'chasi, 14, Andijon, 170100, O'zbekiston (Sog'lom Turmush MFY, near Bobur Arena & Youth Technopark; approx. `40.7821, 72.3442`)
- **Phone:** `+998 88 900 02 03`
- **Email:** `baxtiyorjonsobirjonov@gmail.com`
- **Telegram:** `https://t.me/aidesignpro` (`@aidesignpro`)
- **Consultation Booking:** `https://cal.com/aidesignpro/meeting`
- **Social / Profiles:**
  - LinkedIn: `https://www.linkedin.com/in/baxtiyorjon-s/`
  - Behance: `https://www.behance.net/aidesignpro`
  - Instagram: `https://www.instagram.com/baxtiyorjon_s/`
  - GitHub: `https://github.com/aidesign`

### Verified Portfolio Projects (5 Distinct Shipped Works)
*(Recon verified that `tores.ai` and `toprealestatedubai.com` resolve to the same Dubai AI PropTech site; they are unified into one flagship case study to eliminate duplication.)*
1. **Tores.ai / Top Real Estate Dubai** (`https://tores.ai/` / `https://www.toprealestatedubai.com/`) — AI-powered Dubai real estate discovery & investment analytics platform (Web Design, UX/UI, Development).
2. **Rekap.ai** (`https://www.rekap.ai/`) — Enterprise AI meeting note-taker & custom AI workflow automation platform with GDPR/ISO 27001 positioning (Webflow Design & Development).
3. **Veya Yachts** (`https://veyayacht.webflow.io/`) — Luxury power catamarans brand showcase & boat configurator web experience (Webflow Design & Development).
4. **10101.art** (`https://onboarding.10101.art/rwa`) — Tokenized fine art / RWA investment onboarding platform featuring Picasso, Warhol, and Banksy (Website Design & Development).
5. **Boxberry Franchise** (`https://fr.boxberry.ru/`) — Logistics franchise web platform for Boxberry (since integrated into Yandex Delivery; Website Design & Development).

### Locked Technology Stack & Runtime Constraints
- **Framework:** Astro `^7.4.14` (`output: "server"`)
- **CMS:** EmDash `^1.7.1` + `@emdash-cms/cloudflare`
- **Adapter & Edge Cache:** `@astrojs/cloudflare` + `cacheCloudflare()` (`@astrojs/cloudflare/cache`)
- **UI & Islands:** `@astrojs/react` + React `^19.3.1` + `react-dom` `^19.3.1`
- **Styling:** Tailwind CSS `^4.3.5` via `@tailwindcss/vite` (CSS-first `@import "tailwindcss";` + `@theme`)
- **Motion & Smooth Scroll:** GSAP `^3.15.1` (`ScrollTrigger`) + Lenis `^1.3.30`
- **3D / Shader Canvas:** Three.js `^0.187.0`
- **Local Toolchain:** Node.js `v24.13.1` (satisfies EmDash's `>= 22.23.4` requirement), npm `11.8.0`, Git `2.55.0`

### Deployment Facts & Targets (Confirmed)
1. **GitHub Target:** `github.com/aidesign/aidesign.uz` (public). The existing September 2026 single-file `index.html` is preserved on a `legacy-archive` branch before updating `main`.
2. **Cloudflare Account (`baxtiyorjonsobirjonov@gmail.com`):** Authenticated via MCP; **Cloudflare R2 is enabled** alongside Workers and D1, allowing full live Worker + D1 (`aidesign-uz`) + R2 (`aidesign-uz-media`) deployment to `aidesign-uz.<subdomain>.workers.dev` during this build, plus automated GitHub Actions CI/CD (`.github/workflows/deploy.yml`).
3. **Domain DNS (`aidesign.uz`):** Nameservers currently point to `rdns1/2/3.ahost.uz`. Initial live deployment goes to `aidesign-uz.<subdomain>.workers.dev` in EmDash Staging (`noindex`) mode; custom domain cutover (`aidesign.uz`) follows once DNS moves to Cloudflare.

---

## 4. Approaches Considered & Selected

- **Approach A (Astro Static + Lightweight Edge Lead API):** Fastest static delivery and minimal operational footprint, but lacks a browser CMS admin UI for non-developer updates.
- **Approach B (Astro + Sanity Headless CMS):** Adds browser editorial management, but introduces a separate SaaS CMS account, token/webhook sync, and vendor split.
- **Approach C (Next.js App Router):** Familiar full React runtime, but carries a heavier baseline client bundle (~90–120 KB) that hurts mobile Core Web Vitals on Uzbekistan networks.
- **Selected Approach (User-Specified): Astro v7.4 + EmDash CMS v1.7 (Cloudflare Workers + D1 + R2) + Tailwind CSS v4 + React v19.3 + GSAP + Lenis + Three.js, deployed via GitHub + Cloudflare.**
  - **Why it fits:** Runs CMS + SSR frontend + edge caching (`cacheCloudflare()`) + lead API inside a single Cloudflare Worker with zero external CMS vendor, native Astro live content collections, row-per-locale `uz`/`ru`/`en` publishing, automatic tag-based cache invalidation, and zero-hydration static HTML shell around selective React 19 / Three.js / GSAP islands.

---

## 5. Information Architecture, Trilingual Routing & EmDash Schema

### 5.1 Trilingual Routing Strategy *(Architect Call)*
EmDash requires Astro's default `prefix-other-locales` strategy (prefixing the default locale breaks `/_emdash/admin` with 404). Therefore:
- `i18n.defaultLocale = "uz"`
- `i18n.locales = ["uz", "ru", "en"]`
- `i18n.fallback = { ru: "uz", en: "uz" }`
- **URL Structure:**
  - Uzbek (default, unprefixed): `/`, `/services`, `/services/[slug]`, `/work`, `/work/[slug]`, `/about`, `/process`, `/insights`, `/insights/[slug]`, `/contact`, `/privacy`
  - Russian: `/ru`, `/ru/services`, `/ru/services/[slug]`, `/ru/work`, `/ru/work/[slug]`, `/ru/about`, `/ru/process`, `/ru/insights`, `/ru/insights/[slug]`, `/ru/contact`, `/ru/privacy`
  - English: `/en`, `/en/services`, `/en/services/[slug]`, `/en/work`, `/en/work/[slug]`, `/en/about`, `/en/process`, `/en/insights`, `/en/insights/[slug]`, `/en/contact`, `/en/privacy`
  - Shared route slugs (`/services/`, `/work/`, `/insights/`) across locales align cleanly with EmDash's per-collection `urlPattern` (e.g., `/services/{slug}`), ensuring `getHreflangAlternates()`, per-collection XML sitemaps, and the header language switcher resolve deterministically across all 3 locales with zero 404s.
- **Legacy URL Preservation (301 Redirects in `seed/seed.json`):**
  - `/eyecan` -> `/work` (`301`)
  - `/resources` -> `/insights` (`301`)

### 5.2 Complete 12-Service Catalog (4 Pillars)

| Pillar | Code | Slug | Service Title (EN) | UZ / RU Primary Focus |
|---|---|---|---|---|
| **01 · Product & Software Engineering** | `01` | `custom-web-webflow` | Custom Web & Webflow Development | Veb-sayt va Webflow ishlab chiqish / Разработка сайтов и Webflow |
| | `02` | `web-apps-telegram-bots` | Web Apps, SaaS & Telegram Bots | Veb-ilovalar, SaaS va Telegram botlar / Веб-приложения, SaaS и Telegram-боты |
| | `03` | `mobile-apps` | Mobile Apps (iOS & Android) | Mobil ilovalar (iOS va Android) / Мобильные приложения (iOS и Android) |
| **02 · Enterprise Systems & AI** | `04` | `odoo-erp` | Odoo ERP Implementation | Odoo ERP joriy etish / Внедрение Odoo ERP |
| | `05` | `crm-erp` | Custom CRM & ERP Systems | CRM va ERP tizimlar / Разработка и внедрение CRM/ERP |
| | `06` | `ai-automation` | AI & Business Automation | Sun'iy intellekt va biznes avtomatizatsiyasi / ИИ и автоматизация бизнеса |
| **03 · Design & Brand Systems** | `07` | `brand-strategy-identity` | Brand Strategy & Identity | Brend strategiyasi va aydentika / Бренд-стратегия и айдентика |
| | `08` | `ux-ui-design` | UX/UI & Product Design | UX/UI va mahsulot dizayni / UX/UI и продуктовый дизайн |
| **04 · Search, AI Discovery & Paid Growth** | `09` | `seo-geo-aeo` | SEO, GEO & AEO Optimization | SEO, GEO va AEO optimizatsiya / SEO, GEO и AEO продвижение |
| | `10` | `chatgpt-ads` | ChatGPT Ads | ChatGPT Ads reklamasi / Реклама в ChatGPT Ads |
| | `11` | `google-ads` | Google Ads | Google Ads kontekst reklamasi / Контекстная реклама Google Ads |
| | `12` | `meta-ads-smm` | Meta Ads & SMM | Meta Ads va SMM marketing / Таргетинг Meta Ads и SMM |

### 5.3 EmDash Collections (`seed/seed.json`)
All routable collections enable `supports: ["drafts", "revisions", "search", "seo"]`. Entries are seeded in Uzbek (`uz`) first, followed by linked Russian (`ru`) and English (`en`) translations via `locale` + `translationOf`.

1. **`services`** (`urlPattern: "/services/{slug}"`) — 12 × 3 = 36 published entries.
   - Fields: `title` (`string`, req, searchable), `code` (`string`, `translatable: false`), `pillar` (`select`: `engineering|enterprise-ai|design-brand|growth-search`, `translatable: false`), `sort_order` (`integer`, `translatable: false`), `tagline` (`string`, searchable), `answer_summary` (`text`, searchable — 40–60 word AEO/GEO opening answer), `timeline` (`string`), `engagement_model` (`string`), `tech_stack` (`string`), `deliverables` (`repeater`: `title`, `description`), `comparison_rows` (`repeater`: `criterion`, `typical`, `aidesign`), `process_steps` (`repeater`: `step`, `title`, `detail`), `faqs` (`repeater`: `question`, `answer`), `content` (`portableText`, searchable), `featured_image` (`image`, optional).
2. **`projects`** (`urlPattern: "/work/{slug}"`) — 5 × 3 = 15 published entries.
   - Fields: `title` (`string`, req, searchable), `client` (`string`, searchable), `industry` (`string`), `year` (`string`, optional, `translatable: false`), `live_url` (`url`, `translatable: false`), `sort_order` (`integer`, `translatable: false`), `scope_tags` (`string`), `summary` (`text`, searchable), `challenge` (`text`), `solution` (`text`), `deliverables` (`repeater`: `item`), `content` (`portableText`, searchable), `featured_image` (`image`, optional).
   - **Scope Accuracy Guardrail *(Architect Call)*:** Case study copy strictly reflects the verified scope claimed on Aidesign's live site (`Website design and development` / `Webflow design and development` / UX/UI & onboarding web experience) and publicly observable product context — never overclaiming client-owned AI models, trading engines, or backend infrastructure, and omitting unverified delivery years or unverified ROI metrics unless supplied.
3. **`insights`** (`urlPattern: "/insights/{slug}"`) — 3 authoritative E-E-A-T guides × 3 = 9 published entries (authored by `Baxtiyorjon Sobirjonov`):
   - `seo-geo-aeo-guide-uzbekistan` — How businesses rank on Google & Yandex and get cited in ChatGPT, Perplexity & AI Overviews.
   - `odoo-vs-custom-erp-uzbekistan` — Odoo ERP vs Custom CRM/ERP for manufacturing, retail & distribution companies in Uzbekistan.
   - `chatgpt-ads-google-meta-growth` — Building a full-funnel acquisition engine across ChatGPT Ads, Google Ads, Meta Ads & SMM.
   - Fields: `title` (`string`, req, searchable), `excerpt` (`text`, searchable), `answer_summary` (`text`, searchable), `reading_time` (`string`), `updated_label` (`string`, `translatable: false`), `faqs` (`repeater`: `question`, `answer`), `content` (`portableText`, searchable), `featured_image` (`image`, optional).
4. **`leads`** (non-routable, `routable: false`, `supports: ["search"]`, excluded from sitemap) — Stores submitted project briefs directly in EmDash/D1 so every lead is auditable in `/_emdash/admin`.
   - Fields: `title` (`string`, auto-formatted e.g. `Name — Services`), `full_name` (`string`), `company` (`string`), `contact_channel` (`string` — phone/Telegram/email), `services` (`string`), `budget_band` (`string`), `timeline` (`string`), `locale` (`string`), `message` (`text`), `source_path` (`string`).

### 5.4 Taxonomies, Bylines, Menus & Resilient Fallback
- **Taxonomies:** `pillar` (attached to `services`, localized `uz`/`ru`/`en`); `topic` (attached to `insights`, localized `uz`/`ru`/`en`).
- **Byline:** `baxtiyorjon-sobirjonov` (`Baxtiyorjon Sobirjonov`, Founder & Principal Architect, Aidesign).
- **Menus:** Localized `primary` and `footer` menus.
- **Zero-Blank-Page Fallback Layer (`src/lib/content.ts`):** All page data fetchers query EmDash live collections first (passing `locale` and registering `Astro.cache.set(cacheHint)` when enabled). If a fresh database has not yet run sample content seeding, the data helper seamlessly falls back to the strongly-typed static snapshot of the exact same `uz`/`ru`/`en` agency data so visitors and crawlers never hit an empty page or 500 error.

---

## 6. Visual Design System, Motion & Interactive Islands

### 6.1 Aesthetic Direction *(Architect Call)*
**Swiss Architectural Engineering Studio** — built for executive clarity and tactile precision, rejecting all generic AI-agency tropes:
- **Color Palette (No Violet/Purple):**
  - Primary Dark Canvas: **Obsidian Carbon** `#0B0C0F` (surface `#14161B`, border `#242730`, ink `#F4F3EE`, muted `#9A9FA8`)
  - Primary Editorial Light Canvas: **Architectural Alabaster** `#F4F3EE` (surface `#FFFFFF`, subtle `#EAE8E1`, border `#D7D4CB`, ink `#111317`, muted `#5A5E66`)
  - Signal Accent: **International Vermilion** `#E63E1C` (hover `#CC3214`, soft tint `rgba(230, 62, 28, 0.10)`)
  - High contrast across every band (WCAG AA/AAA compliant).
- **Typography (Full Latin + Uzbek `oʻ`/`gʻ` + Cyrillic Coverage):**
  - Display Headings: **Onest** (self-hosted `@fontsource-variable/onest`) — clean geometric authority across Uzbek, Russian, and English without Cyrillic fallback degradation.
  - Body & UI: **Golos Text** (self-hosted `@fontsource-variable/golos-text`) — crisp Swiss editorial readability.
  - Technical Metadata: **JetBrains Mono** (self-hosted `@fontsource-variable/jetbrains-mono`) — tabular numbers, service indices `01—12`, coordinates `40.7821° N, 72.3442° E`, stack tags.
- **Page Rhythm & Layout Discipline *(Architect Call)*:**
  - Strict equal container edges (`max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12`), hairline architectural grid lines, generous negative space, distinct alternating obsidian/alabaster section cadence, zero nested box clutter.
  - **Photography-Free Swiss Architectural & Diagrammatic Visual System (with CMS Media Slots Ready):** Rather than using misleading stock photos pretending to depict the Andijan team/office or capturing unapproved screenshots of rebranded client URLs (e.g. `fr.boxberry.ru` now forwarding to Yandex Delivery), the launch visual system uses a bespoke geometric **AIdesign** architectural SVG brand mark, crisp interactive capability/architecture diagrams (Odoo/ERP flow, SEO/GEO/AEO discovery pipelines, multi-channel paid acquisition funnels), editorial typographic case-study previews, and dynamic SVG/OG social cards — while wiring optional EmDash `featured_image` fields across `services`, `projects`, and `insights` so real team photos and client mockups upload seamlessly in `/_emdash/admin` at any time.

### 6.2 Three.js (`v0.187`) Hero Surface (`src/components/islands/HeroTopologyCanvas.tsx`)
- Renders a bespoke custom GLSL shader architectural contour/elevation grid (obsidian terrain with subtle vermilion signal isolines reacting gently to pointer coordinates and slow ambient flow).
- **Strict Performance & Accessibility Budget:**
  - Hydrated with `client:idle` — never delays First Contentful Paint or Largest Contentful Paint.
  - Crisp SSR SVG architectural grid sits immediately underneath at 0ms (zero empty frame, zero CLS).
  - Caps pixel ratio at `Math.min(window.devicePixelRatio, 1.5)`, single WebGL context site-wide, automatically pauses RAF loop via `IntersectionObserver` when scrolled out of view or when `document.hidden === true`, and skips WebGL loop completely under `prefers-reduced-motion: reduce`.

### 6.3 GSAP (`v3.15`) + Lenis (`v1.3`) Motion System (`src/scripts/motion.ts`)
- Unified smooth-scroll controller wiring `Lenis` into `gsap.ticker` and `ScrollTrigger.update` with clean teardown on unmount/navigation.
- Disabled automatically when `window.matchMedia('(prefers-reduced-motion: reduce)').matches`.
- **Choreography:** Crisp load entrance for hero headline/actions, restrained micro-interactions (2px card lift, animated underline draw, crisp tactile button press), and one signature ScrollTrigger choreography on the Process & Capabilities bands.
- **No Invisible-Content Trap:** Elements never rely on `opacity: 0` in static CSS; GSAP uses `gsap.from` only after confirming JS execution and reduced-motion opt-in, so crawlers and no-JS renders always see 100% visible content.

### 6.4 React v19.3 Interactive Islands
1. **`HeaderNav.tsx` (`client:load`)**: Minimal top bar (brand mark, Services / Work / Process / Insights / About links, `UZ · RU · EN` locale switcher, primary Contact CTA) + accessible mobile menu drawer with keyboard `Escape` handling and proper `aria-expanded`.
2. **`HeroTopologyCanvas.tsx` (`client:idle`)**: Three.js GLSL architectural surface on the home hero.
3. **`ServiceMatrix.tsx` (`client:visible`)**: Interactive 4-pillar capability explorer on Home and `/services`, allowing visitors to filter all 12 services live, inspect stack/timeline/deliverables, and jump straight to the dedicated service page or pre-select that service in the brief wizard. *(Full SSR list of all 12 service links rendered cleanly for SEO/crawlers.)*
4. **`ProjectBriefWizard.tsx` (`client:visible`)**: Multi-step interactive brief & scope builder (Step 1: pick 1+ of the 12 services; Step 2: timeline & budget range; Step 3: name, company, Telegram/phone/email, project brief + honeypot field). Submits `POST /api/lead`, displays inline field validation errors, confirms receipt only after real HTTP 200, and offers instant 1-click handoff to Telegram (`https://t.me/aidesignpro`) with prefilled context or Cal.com booking.

---

## 7. Distinguished SEO, GEO & AEO Architecture

### 7.1 Technical SEO & Internationalization
- **SSR HTML Everywhere:** Every route renders complete semantic HTML (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`), single `<h1>`, strict `H1 -> H2 -> H3` order, descriptive `alt` text, and zero client-only blank shells.
- **Canonicals & Reciprocal `hreflang`:** Every page (both EmDash CMS entries via `<EmDashHead>` + `getSeoMeta()` and custom static pages via shared `SeoHead.astro` helper) emits:
  - Self-referencing `<link rel="canonical" href="https://aidesign.uz/..." />`
  - All three locale alternates (`hreflang="uz"`, `hreflang="ru"`, `hreflang="en"`) plus `hreflang="x-default"` pointing to `https://aidesign.uz/...` (Uzbek root), matching the XML sitemap 1:1.
  - `<html lang="uz|ru|en">`, `og:locale` (`uz_UZ`, `ru_RU`, `en_US`), and `og:locale:alternate`.
- **Sitemaps (`src/pages/sitemap.xml.ts` + `src/pages/sitemap-pages.xml.ts`):**
  - Unified sitemap index listing `/sitemap-pages.xml` (all core static trilingual routes with full `xhtml:link` alternates) alongside EmDash's locale-aware collection sitemaps (`/sitemap-services.xml`, `/sitemap-projects.xml`, `/sitemap-insights.xml`), ensuring zero orphaned core pages and zero conflicting `hreflang` pairs.
- **Robots (`src/pages/robots.txt.ts`):**
  - Explicit `User-agent: *` allow rule, disallows `/_emdash/` and `/api/`, explicitly welcomes search and AI discovery crawlers (`Googlebot`, `Yandex`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Perplexity-User`, `Claude-SearchBot`, `Claude-User`, `meta-webindexer`), declares `Sitemap: https://aidesign.uz/sitemap.xml`, and points to `/llms.txt`.

### 7.2 Structured Data (`JSON-LD @graph`, SSR-Injected)
Rendered in `<head>` as deterministic server-rendered `<script type="application/ld+json">` (never client-side JS):
- **Global Entity Graph (`@id` linked across every page):**
  - `Organization` & `ProfessionalService` / `LocalBusiness` (`https://aidesign.uz/#organization`): legal/brand name `AIdesign`, founder `Baxtiyorjon Sobirjonov`, verified Andijan `PostalAddress` (`Bepayon ko'chasi, 14`, `Andijon`, `170100`, `UZ`), `GeoCoordinates` (`40.7821, 72.3442`), `telephone`, `email`, `areaServed` (`Andijan`, `Fergana Valley`, `Uzbekistan`, `CIS`, `Worldwide`), `knowsAbout` (all 12 domains), `sameAs` (LinkedIn, Behance, Instagram, Telegram, GitHub), and `hasOfferCatalog` listing all 12 services. *(Architect Call: `openingHoursSpecification` is omitted until official hours are confirmed so no unverified hours are fabricated.)*
  - **Legal / Privacy (`/privacy`) *(Confirmed)*:** Trilingual privacy policy aligned with the **Law of the Republic of Uzbekistan "On Personal Data" (O'RQ-547 / ZRU-547)** replacing the legacy Italian `Legislative Decree 196/03` notice, naming **AIdesign / Baxtiyorjon Sobirjonov** (Andijan, Bepayon st. 14) as data operator.
  - `WebSite` (`https://aidesign.uz/#website`) linked to publisher `#organization`.
- **Page-Specific Schemas:**
  - `Service` on all 36 service detail pages (`provider`, `serviceType`, `areaServed`, `url`, `description`).
  - `FAQPage` on Home, every Service page, and Insights articles (strictly matching visible on-page Q&A text).
  - `CreativeWork` on all 15 localized case study pages.
  - `Article` on Insights pages with `author` (`Person`: Baxtiyorjon Sobirjonov), `datePublished`, `dateModified`, `inLanguage`.
  - `BreadcrumbList` on every non-home route.

### 7.3 GEO / AEO (AI Search & Agent Readability)
- **Answer-First Content Pattern:** Every service and insight page leads with a crisp, self-contained 40–60 word direct answer summary, structured deliverables table, side-by-side comparison matrix (e.g., Odoo vs Custom ERP; SEO vs GEO vs AEO; ChatGPT Ads vs Google Ads), numbered methodology steps, natural-language FAQs, and visible freshness stamp (`2026-12-08`).
- **Machine-Readable Discovery Endpoints:**
  - `GET /llms.txt` — Concise `llmstxt.org`-compliant Markdown directory of Aidesign, Andijan location, all 12 services, 5 verified projects, contact channels, and links to `/llms-full.txt` and `/services.md`.
  - `GET /llms-full.txt` — Dynamically assembled full Markdown corpus compiled from live EmDash collections (with fallback), giving ChatGPT, Perplexity, Claude, and autonomous buying agents clean, complete, zero-HTML agency facts in one fetch.
  - `GET /services.md` — Structured Markdown reference of all 12 services, deliverables, typical timelines, engagement models, and inquiry channels.

---

## 8. Lead Capture API, Worker Architecture & Deployment

### 8.1 Lead Capture Endpoint (`src/pages/api/lead.ts`)
- Accepts `POST` JSON payload from `ProjectBriefWizard.tsx` (and standard form submissions).
- Validates inputs strictly (required name, contact channel, >= 1 selected service, message length bounds), rejects honeypot spam silently (`200`), and enforces basic content-type/origin checks.
- Persists the lead into Cloudflare D1 (via EmDash's `leads` table / runtime DB binding when initialized) AND, when optional Cloudflare Worker secrets `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` are configured, forwards a formatted lead alert immediately to Telegram.
- Returns deterministic JSON `{ ok: true, leadId, telegramUrl }` so the UI shows a real confirmation and an instant one-click Telegram follow-up button.

### 8.2 Cloudflare Workers Configuration
- **`astro.config.mjs`:**
  - `output: "server"`, `adapter: cloudflare()`, `cache: { provider: cacheCloudflare() }`, `routeRules` caching public HTML routes (`maxAge: 300, swr: 86400`) while keeping `/_emdash/*` and `/api/*` uncached (`no-store`).
  - `i18n: { defaultLocale: "uz", locales: ["uz", "ru", "en"], fallback: { ru: "uz", en: "uz" } }`.
  - `vite: { plugins: [tailwindcss()] }`.
  - `integrations: [react(), emdash({ database: d1({ binding: "DB", session: "auto", coalesce: true }), storage: r2({ binding: "MEDIA" }), toolbar: "client" })]`.
- **`src/worker.ts`:** Re-exports `EmDashWorker as default, EmDashRoom, EmDashRoomSite, PluginBridge` from `@emdash-cms/cloudflare/worker`.
- **`wrangler.jsonc`:**
  - `name: "aidesign-uz"`, `main: "./src/worker.ts"`, `compatibility_date: "2026-12-08"`, `compatibility_flags: ["nodejs_compat"]`.
  - `observability: { enabled: true, traces: { enabled: true } }`.
  - `d1_databases`: `binding: "DB"`, `database_name: "aidesign-uz"`.
  - `r2_buckets`: `binding: "MEDIA"`, `bucket_name: "aidesign-uz-media"`.
  - `durable_objects`: `EMDASH_ROOMS` -> `EmDashRoom` (SQLite storage).
  - `triggers.crons: ["* * * * *"]`.
  - **Staging vs. Production Origin Sequence *(Architect Call — resolves EmDash WebAuthn passkey `rpId` constraint)*:** Omit `EMDASH_SITE_URL` from `wrangler.jsonc` during initial `workers.dev` staging deployment so EmDash records the active `workers.dev` origin and first-run `/_emdash/admin` setup + WebAuthn passkeys work immediately, while keeping EmDash in **Staging (`noindex`)** mode so `workers.dev` is never indexed. Public `canonical`, `hreflang`, sitemap, and `llms.txt` URLs dynamically resolve from `settings.url` / `EMDASH_SITE_URL` / request origin (defaulting to `https://aidesign.uz` once live). At DNS cutover (when `aidesign.uz` moves from `ahost.uz` to Cloudflare DNS), add `EMDASH_SITE_URL: "https://aidesign.uz"`, bind the `aidesign.uz` custom domain route, run EmDash **Settings > General > Change domain**, and click **Go live**.
- **Middleware (`src/middleware.ts`):** Attaches clean security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`) on public routes without breaking `/_emdash/admin`.

### 8.3 GitHub + Cloudflare CI/CD & Live Deployment
- Repository `github.com/aidesign/aidesign.uz`: preserve existing `index.html` on `legacy-archive` branch, then push full rebuild to `main`.
- Clean `.gitignore` (excluding `.env`, `.wrangler`, `dist`, `node_modules`, `data.db`, `uploads`), `.env.example` (documenting `EMDASH_ENCRYPTION_KEY`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`), and `.github/workflows/deploy.yml` running `npm ci`, `npm run check`, `npm run build`, and `npx wrangler deploy` on push to `main`.
- **Live Deployment & Cutover Steps:**
  1. Provision D1 (`aidesign-uz`) + R2 (`aidesign-uz-media`) + deploy Cloudflare Worker (`aidesign-uz`) live to `*.workers.dev` and configure `EMDASH_ENCRYPTION_KEY` secret.
  2. Complete EmDash first-run setup at `/_emdash/admin` on the `workers.dev` URL (selecting sample content to populate D1 while leaving **Staging** enabled so `workers.dev` stays `noindex`).
  3. Add `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` in GitHub repository secrets so future pushes to `main` auto-deploy.
  4. When cutting over `aidesign.uz` from `ahost.uz` to Cloudflare DNS: attach the `aidesign.uz` custom domain route, set `EMDASH_SITE_URL="https://aidesign.uz"`, run EmDash **Settings > General > Change domain**, and select **Go live** to lift `noindex`.

---

## 9. Left to the Builder

- Exact Tailwind CSS v4 `@theme` scale, CSS custom property naming, and granular component breakdown.
- Exact GLSL vertex/fragment shader math for `HeroTopologyCanvas.tsx` (adhering to the obsidian/vermilion architectural topology aesthetic and strict performance/reduced-motion guardrails).
- Exact GSAP timeline easing curves and ScrollTrigger markers/scrub values.
- Automated verification suite (EmDash seed validation `npx emdash seed seed/seed.json --validate`, TypeScript/Astro `astro check`, production Vite/Cloudflare build verification, local dev HTTP/route/JSON-LD/hreflang/llms.txt/API smoke tests, and real headless browser responsive visual checks across desktop `1440px`, tablet `768px`, and mobile `390px`/`320px`).
