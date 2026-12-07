# AIdesign (`aidesign.uz`) Full Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (inline execution selected for continuous full build) with TDD and a fresh final whole-branch reviewer before deployment. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy the complete trilingual (`uz`/`ru`/`en`) **AIdesign** IT & Digital Growth Agency platform (`aidesign.uz`, Andijan, Uzbekistan) on Astro v7.4 + EmDash CMS v1.7 + Cloudflare Workers (D1 + R2) + Tailwind CSS v4 + React v19.3 + GSAP + Lenis + Three.js, with authoritative SEO/GEO/AEO infrastructure, GitHub CI/CD (`aidesign/aidesign.uz`), and live Cloudflare deployment.

**Architecture:** Server-rendered Astro v7.4 app (`output: "server"`) powered by EmDash v1.7 live collections (`services`, `projects`, `insights`, `leads`) on Cloudflare D1 + R2 with `cacheCloudflare()` edge caching and Astro default `prefix-other-locales` i18n (`uz` unprefixed at `/`, `/ru/`, `/en/`) so `/_emdash/admin` works cleanly. A single typed TypeScript data source (`src/data/*`) generates `seed/seed.json` deterministically AND powers the zero-blank-page pre-seed fallback layer (`src/lib/content.ts`). Swiss architectural obsidian/alabaster/vermilion design system with self-hosted Onest + Golos Text + JetBrains Mono, a `client:idle` Three.js GLSL topology hero, GSAP + Lenis motion controller, and React 19 interactive islands.

**Tech Stack:** Astro `^7.4.14`, EmDash `^1.7.1`, `@emdash-cms/cloudflare`, `@astrojs/cloudflare`, `@astrojs/react`, React `^19.3.1`, Tailwind CSS `^4.3.5` (`@tailwindcss/vite`), GSAP `^3.15.1`, Lenis `^1.3.30`, Three.js `^0.187.0`, `@fontsource-variable/onest`, `@fontsource-variable/golos-text`, `@fontsource-variable/jetbrains-mono`, Vitest, Wrangler.

**Spec:** `docs/superpowers/specs/2026-12-08-aidesign-uz-design.md`

## Global Constraints

- Exact brand & operator name: **AIdesign** / **AIdesign / Baxtiyorjon Sobirjonov** (`aidesign.uz`).
- Verified Andijan NAP: `Bepayon ko'chasi, 14, Andijon, 170100, O'zbekiston` (`40.7821, 72.3442`), `+998 88 900 02 03`, `baxtiyorjonsobirjonov@gmail.com`, `https://t.me/aidesignpro`, `https://cal.com/aidesignpro/meeting`, LinkedIn `baxtiyorjon-s`, Behance `aidesignpro`, Instagram `baxtiyorjon_s`, GitHub `aidesign`.
- Exact 12 services across 4 pillars (`engineering`, `enterprise-ai`, `design-brand`, `growth-search`), seeded in all 3 locales (`uz`, `ru`, `en`) = 36 entries.
- Exact 5 verified real portfolio projects (`tores-ai-dubai`, `rekap-ai`, `veya-yachts`, `10101-art`, `boxberry-franchise`), seeded in all 3 locales = 15 entries. No fabricated testimonials, metrics, ROI stats, years, or office hours.
- Default locale `uz` MUST remain unprefixed (`prefix-other-locales`) so `/_emdash/admin` never 404s.
- Omit hardcoded `EMDASH_SITE_URL` in `wrangler.jsonc` during initial `workers.dev` staging deploy so WebAuthn passkeys work; keep EmDash in Staging (`noindex`) until `aidesign.uz` DNS moves to Cloudflare.
- Zero violet/purple palette accents; zero hidden `opacity: 0` static content; full `prefers-reduced-motion` support and pause button on the persistent Three.js hero canvas; native `<dialog>` mobile drawer; `:user-invalid` + ARIA-synced form validation.
- Privacy policy (`/privacy`) aligned with Uzbekistan Law on Personal Data (`O'RQ-547` / `ZRU-547`).
- GitHub target: `aidesign/aidesign.uz` (archive existing Sep 2026 `index.html` to `legacy-archive` branch before pushing `main`).
- Cloudflare Workers defaults: `compatibility_date: "2026-12-08"`, `compatibility_flags: ["nodejs_compat"]`, `observability: { enabled: true, traces: { enabled: true } }`, `EmDashWorker` default export from `@emdash-cms/cloudflare/worker`.

## Review Focus

1. **Unseeded / fresh D1 database on first deploy:** Before the admin runs the EmDash setup wizard or loads sample content, every public route (`/`, `/services/*`, `/work/*`, `/insights/*`, `/llms-full.txt`) must return `200` with complete trilingual content via fallback instead of crashing or rendering empty lists (pinned in Task 3 tests).
2. **EmDash admin route isolation from i18n & cache rules:** `/_emdash/admin` and `/_emdash/api/*` must never be captured by locale middleware, security-header CSP breakage, or `routeRules` edge caching (pinned in Task 1 & Task 7 verification).
3. **Reciprocal `hreflang` + self-referencing canonicals across every locale:** Every page in `uz`, `ru`, and `en` must list itself, both siblings, and `x-default` with matching normalized URLs (no trailing-slash mismatch or cross-locale canonicals) across HTML `<head>` and `/sitemap-pages.xml` (pinned in Task 3 & Task 6 tests).
4. **Malformed, oversized, or honeypot lead submissions to `POST /api/lead`:** Invalid JSON, missing required fields, unknown service slugs, overly long strings, or filled honeypot fields must be safely handled with structured `400` field errors or silent `200` spam drop without crashing D1 or leaking stack traces (pinned in Task 4 tests).
5. **Reduced-motion & WebGL-unavailable browsers + narrow `320px` viewports:** Pages must render with zero horizontal overflow, full content visibility (`opacity: 1`), graceful SVG hero fallback when WebGL fails or `prefers-reduced-motion: reduce` is active, and working keyboard-accessible `<dialog>` navigation (pinned in Task 5 & Task 7 QA).

---

## File Structure Map

```text
c:\Web\aidesign-uz/
├── .github/workflows/deploy.yml          # Automated check + build + wrangler deploy on push to main
├── .gitignore
├── .env.example
├── astro.config.mjs                      # Astro 7.4 + Cloudflare + cacheCloudflare + Tailwind v4 + React 19 + EmDash 1.7 + i18n
├── wrangler.jsonc                        # Worker config: DB (D1), MEDIA (R2), EMDASH_ROOMS (DO), observability, cron
├── package.json                          # Dependencies, scripts, emdash.seed pointer
├── tsconfig.json
├── vitest.config.ts
├── scripts/
│   └── build-seed.mjs                    # Deterministic generator writing validated seed/seed.json from src/data/*
├── seed/
│   └── seed.json                         # EmDash v1 schema + trilingual content (36 services, 15 projects, 9 insights, redirects)
├── src/
│   ├── worker.ts                         # Re-exports EmDashWorker, EmDashRoom, EmDashRoomSite, PluginBridge
│   ├── live.config.ts                    # EmDash live collection loader registration
│   ├── middleware.ts                     # Security headers for public routes (skips /_emdash/*)
│   ├── styles/
│   │   └── global.css                    # Tailwind v4 @import + @theme + Swiss architectural tokens + :user-invalid + dialog drawer CSS
│   ├── scripts/
│   │   └── motion.ts                     # Lenis + GSAP ScrollTrigger singleton controller with reduced-motion guard
│   ├── lib/
│   │   ├── i18n.ts                       # Locale types, path normalization, localized path builders, alternate URL generator
│   │   ├── content.ts                    # EmDash live query wrappers with cacheHint + deterministic pre-seed fallback
│   │   ├── seo.ts                        # Canonical, hreflang, OG/Twitter, page title/description resolver
│   │   ├── schema.ts                     # Deterministic SSR JSON-LD @graph builders (Org/LocalBusiness, Service, FAQ, Project, Article, Breadcrumb)
│   │   ├── llms.ts                       # Markdown builders for /llms.txt, /llms-full.txt, /services.md
│   │   └── lead.ts                       # Lead schema validation, sanitization, Telegram URL builder, D1 + Telegram dispatcher
│   ├── data/
│   │   ├── agency.ts                     # Verified NAP, founder, socials, coordinates, pillars, legal operator facts
│   │   ├── ui-copy.ts                    # Complete trilingual (uz/ru/en) UI dictionary, nav, footer, hero, process, about, privacy
│   │   ├── services.ts                   # All 12 services × 3 locales (answer blocks, deliverables, comparison tables, steps, FAQs, PortableText)
│   │   ├── projects.ts                   # 5 verified case studies × 3 locales (strictly scoped to verified deliverables)
│   │   └── insights.ts                   # 3 authoritative SEO/GEO/AEO/Odoo/Ads pillar guides × 3 locales
│   ├── layouts/
│   │   └── BaseLayout.astro              # <EmDashHead>, SEO/hreflang, JSON-LD @graph, HeaderNav, Footer, motion loader
│   ├── components/
│   │   ├── BrandMark.astro               # Bespoke geometric AIdesign SVG mark
│   │   ├── ServiceDiagram.astro          # Crisp Swiss architectural SVG diagrams per pillar
│   │   ├── Footer.astro                  # Architectural obsidian footer with verified Andijan NAP & trilingual links
│   │   ├── islands/
│   │   │   ├── HeaderNav.tsx             # React 19 header + native modal <dialog> mobile drawer + UZ/RU/EN switcher
│   │   │   ├── HeroTopologyCanvas.tsx    # React 19 + Three.js GLSL topology surface with Pause/Play + reduced-motion + IO pause
│   │   │   ├── ServiceMatrix.tsx         # React 19 interactive 4-pillar filter + 12-service explorer
│   │   │   └── ProjectBriefWizard.tsx    # React 19 accessible 3-step brief builder (:user-invalid + ARIA + /api/lead)
│   │   └── views/
│   │       ├── HomeView.astro            # Shared trilingual Home page composition
│   │       ├── ServicesView.astro        # Shared trilingual Services hub
│   │       ├── ServiceDetailView.astro   # Shared trilingual Service detail page (answer block, table, process, FAQ)
│   │       ├── WorkView.astro            # Shared trilingual Portfolio index
│   │       ├── ProjectDetailView.astro   # Shared trilingual Case Study detail page
│   │       ├── AboutView.astro           # Shared trilingual Andijan Agency & Founder page
│   │       ├── ProcessView.astro         # Shared trilingual Methodology & Engineering Process page
│   │       ├── InsightsView.astro        # Shared trilingual Insights hub
│   │       ├── InsightDetailView.astro   # Shared trilingual Guide/Article detail page
│   │       ├── ContactView.astro         # Shared trilingual Contact & Project Brief Wizard page
│   │       └── PrivacyView.astro         # Shared trilingual O'RQ-547 Privacy Policy page
│   └── pages/
│       ├── index.astro                   # UZ default routes
│       ├── services/index.astro
│       ├── services/[slug].astro
│       ├── work/index.astro
│       ├── work/[slug].astro
│       ├── about.astro
│       ├── process.astro
│       ├── insights/index.astro
│       ├── insights/[slug].astro
│       ├── contact.astro
│       ├── privacy.astro
│       ├── 404.astro
│       ├── ru/...                        # Mirror routes passing locale="ru" to views
│       ├── en/...                        # Mirror routes passing locale="en" to views
│       ├── api/lead.ts                   # POST /api/lead endpoint
│       ├── robots.txt.ts                 # AI & search crawler policy + sitemap + llms.txt reference
│       ├── sitemap.xml.ts                # Unified sitemap index (static pages + EmDash collections)
│       ├── sitemap-pages.xml.ts          # Trilingual core static routes with reciprocal xhtml:link hreflang
│       ├── llms.txt.ts                   # Concise llmstxt.org directory
│       ├── llms-full.txt.ts              # Complete dynamic Markdown corpus
│       ├── services.md.ts                # Structured Markdown service & scope catalog for AI agents
│       └── og/[...slug].svg.ts           # Crisp typographic SVG social preview cards
└── tests/
    ├── config-and-middleware.test.ts
    ├── seed-and-i18n.test.ts
    ├── seo-and-schema.test.ts
    ├── lead-api.test.ts
    └── smoke-e2e.mjs
```

---

### Task 1: Project Scaffold, Core Configs & Cloudflare Worker Entry

**Files:**
- Create: `package.json`, `tsconfig.json`, `vitest.config.ts`, `astro.config.mjs`, `wrangler.jsonc`, `src/worker.ts`, `src/live.config.ts`, `src/middleware.ts`, `.gitignore`, `.env.example`, `.github/workflows/deploy.yml`
- Test: `tests/config-and-middleware.test.ts`

**Interfaces:**
- Produces: Configured npm project with Astro 7.4, EmDash 1.7, Cloudflare adapter + `cacheCloudflare()`, Tailwind v4 Vite plugin, React 19.3, GSAP, Lenis, Three.js, Vitest runner, and `onRequest` security middleware (`src/middleware.ts`).

- [ ] **Step 1: Initialize Git repository, `.gitignore`, `.env.example`, and `package.json`**
  - Initialize `git init -b main`, write `.gitignore` (excluding `node_modules`, `dist`, `.astro`, `.wrangler`, `.env`, `.env.*`, `!.env.example`, `data.db`, `uploads`, `.superpowers`), `.env.example`, and `package.json` with `"emdash": { "seed": "seed/seed.json" }` and scripts `dev`, `build`, `check`, `test`, `seed:build`, `seed:validate`, `deploy`.
- [ ] **Step 2: Install locked dependencies and verify exact installed versions**
  - Run: `npm install`
  - Expected: Exit 0; `astro` 7.4.x, `emdash` 1.7.x, `react` 19.3.x, `tailwindcss` 4.3.x, `gsap` 3.15.x, `lenis` 1.3.x, `three` 0.187.x installed cleanly.
- [ ] **Step 3: Write failing test `tests/config-and-middleware.test.ts`**
  - Assert `wrangler.jsonc` declares `DB`, `MEDIA`, `EMDASH_ROOMS`, `observability.enabled === true`, `observability.traces.enabled === true`, `compatibility_date === "2026-12-08"`, omits hardcoded `EMDASH_SITE_URL`; assert `astro.config.mjs` leaves default locale unprefixed (`defaultLocale: "uz"`, no `prefixDefaultLocale: true`); assert `applySecurityHeaders(pathname, headers)` sets `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` on `/` and skips `/_emdash/admin`.
- [ ] **Step 4: Run test to verify RED**
  - Run: `npx vitest run tests/config-and-middleware.test.ts`
  - Expected: FAIL (files missing).
- [ ] **Step 5: Implement `tsconfig.json`, `vitest.config.ts`, `astro.config.mjs`, `wrangler.jsonc`, `src/worker.ts`, `src/live.config.ts`, `src/middleware.ts`, `.github/workflows/deploy.yml`**
  - Export pure `applySecurityHeaders(pathname: string, headers: Headers): void` from `src/middleware.ts` and invoke in `onRequest`.
- [ ] **Step 6: Run test to verify GREEN and commit**
  - Run: `npx vitest run tests/config-and-middleware.test.ts`
  - Expected: PASS. Commit scaffold & core config.

---

### Task 2: Trilingual i18n Engine, Verified Agency Data & Deterministic EmDash Seed

**Files:**
- Create: `src/lib/i18n.ts`, `src/data/agency.ts`, `src/data/ui-copy.ts`, `src/data/services.ts`, `src/data/projects.ts`, `src/data/insights.ts`, `scripts/build-seed.mjs`, `seed/seed.json`
- Test: `tests/seed-and-i18n.test.ts`

**Interfaces:**
- Consumes: Task 1 Vitest & EmDash CLI.
- Produces:
  - `Locale = "uz" | "ru" | "en"`, `LOCALES`, `DEFAULT_LOCALE`, `localizePath(locale, path)`, `stripLocalePrefix(pathname)`, `getAlternateUrls(origin, pathname)`
  - `AGENCY`, `PILLARS`, `SERVICES_DATA` (12 services × 3 locales), `PROJECTS_DATA` (5 projects × 3 locales), `INSIGHTS_DATA` (3 guides × 3 locales), `UI_COPY`
  - Validated `seed/seed.json` (36 service entries, 15 project entries, 9 insight entries, `leads` collection, taxonomies, byline, localized menus, 301 redirects).

- [ ] **Step 1: Write failing test `tests/seed-and-i18n.test.ts`**
  - Assert `localizePath("uz", "/services/odoo-erp") === "/services/odoo-erp"`, `localizePath("ru", "/services/odoo-erp") === "/ru/services/odoo-erp"`, `localizePath("en", "/") === "/en"`; assert `stripLocalePrefix("/ru/work/rekap-ai") === "/work/rekap-ai"`; assert `SERVICES_DATA` has exactly 12 unique slugs with complete `uz`/`ru`/`en` records including all 8 newly added services (`seo-geo-aeo`, `mobile-apps`, `odoo-erp`, `crm-erp`, `chatgpt-ads`, `meta-ads-smm`, `google-ads`); assert `PROJECTS_DATA` has exactly 5 verified projects with zero Lorem ipsum or Italian template strings; assert `seed/seed.json` validates structural counts (36 services, 15 projects, 9 insights, `translationOf` ordered after source `uz` entry).
- [ ] **Step 2: Run test to verify RED**
  - Run: `npx vitest run tests/seed-and-i18n.test.ts`
  - Expected: FAIL.
- [ ] **Step 3: Implement `src/lib/i18n.ts`, `src/data/agency.ts`, `src/data/ui-copy.ts`, `src/data/services.ts`, `src/data/projects.ts`, `src/data/insights.ts`**
  - Rich, natural, human-grade Uzbek (proper `oʻ`/`gʻ` Latin orthography), Russian, and English copy — answer-first 40–60 word summaries, structured deliverables, comparison matrices, process steps, FAQs, and PortableText bodies with zero fluff or fabricated claims.
- [ ] **Step 4: Implement `scripts/build-seed.mjs` and generate `seed/seed.json`**
  - Run: `npm run seed:build` then `npx emdash seed seed/seed.json --validate`
  - Expected: EmDash seed validator reports valid with 0 errors.
- [ ] **Step 5: Run tests to verify GREEN and commit**
  - Run: `npx vitest run`
  - Expected: All tests PASS. Commit data layer & seed.

---

### Task 3: EmDash Content Service, SEO/GEO/AEO Metadata, JSON-LD `@graph` & AI Corpus Builders

**Files:**
- Create: `src/lib/content.ts`, `src/lib/seo.ts`, `src/lib/schema.ts`, `src/lib/llms.ts`
- Test: `tests/seo-and-schema.test.ts`

**Interfaces:**
- Consumes: `src/lib/i18n.ts`, `src/data/*`, `emdash`.
- Produces:
  - `getServices(locale, astro?)`, `getServiceBySlug(locale, slug, astro?)`, `getProjects(locale, astro?)`, `getProjectBySlug(locale, slug, astro?)`, `getInsights(locale, astro?)`, `getInsightBySlug(locale, slug, astro?)` (query live EmDash collections with cacheHint registration, seamlessly falling back to `src/data/*` when unseeded).
  - `buildSeoMetadata(input)` -> `{ title, description, canonical, ogLocale, ogAlternateLocales, alternates, ogImage }`.
  - `buildBaseGraph(origin, locale)`, `buildServiceGraph(...)`, `buildProjectGraph(...)`, `buildInsightGraph(...)`, `buildBreadcrumbNode(...)`, `buildFaqNode(...)`.
  - `renderLlmsTxt(origin)`, `renderLlmsFullTxt(origin, data)`, `renderServicesMd(origin, services)`.

- [ ] **Step 1: Write failing test `tests/seo-and-schema.test.ts`**
  - Assert `buildSeoMetadata` produces self-referencing canonical, reciprocal `uz`/`ru`/`en` + `x-default` alternates, and normalized origin with no double slashes; assert `buildBaseGraph` contains `ProfessionalService`/`Organization` with exact Andijan address, GeoCoordinates `40.7821`/`72.3442`, `+998 88 900 02 03`, `AIdesign`, zero `openingHoursSpecification`, and 12 `hasOfferCatalog` items; assert `buildServiceGraph` emits `Service` + `FAQPage` + `BreadcrumbList`; assert `getServices("uz")` falls back cleanly to 12 services when EmDash throws or returns empty; assert `renderLlmsTxt`, `renderLlmsFullTxt`, and `renderServicesMd` include all 12 services and 5 verified projects.
- [ ] **Step 2: Run test to verify RED**
  - Run: `npx vitest run tests/seo-and-schema.test.ts`
  - Expected: FAIL.
- [ ] **Step 3: Implement `src/lib/content.ts`, `src/lib/seo.ts`, `src/lib/schema.ts`, `src/lib/llms.ts`**
- [ ] **Step 4: Run test suite to verify GREEN and commit**
  - Run: `npx vitest run`
  - Expected: All tests PASS. Commit content + SEO/GEO/AEO engine.

---

### Task 4: Lead Validation Engine & `POST /api/lead` Worker Endpoint

**Files:**
- Create: `src/lib/lead.ts`, `src/pages/api/lead.ts`
- Test: `tests/lead-api.test.ts`

**Interfaces:**
- Consumes: `src/data/agency.ts`, `src/data/services.ts`, `src/lib/i18n.ts`.
- Produces:
  - `validateLeadPayload(raw: unknown): LeadValidationResult`
  - `buildTelegramHandoffUrl(lead: ValidatedLead): string`
  - `processLeadSubmission(raw: unknown, deps: LeadPersistenceDeps): Promise<LeadResponse>`
  - `POST` APIRoute in `src/pages/api/lead.ts`

- [ ] **Step 1: Write failing test `tests/lead-api.test.ts`**
  - Assert valid submission returns `{ ok: true, status: 200, leadId, telegramUrl }` and invokes optional D1/Telegram dispatchers; assert missing name, missing contact, or empty services array returns `{ ok: false, status: 400, fieldErrors }` keyed by field name; assert unknown service slug is rejected (`400`); assert oversized message (> 2000 chars) is rejected (`400`); assert filled honeypot (`website`) silently returns `200` without invoking D1 or Telegram dispatchers; assert D1 failure gracefully degrades so lead still forwards to Telegram and returns a valid handoff response.
- [ ] **Step 2: Run test to verify RED**
  - Run: `npx vitest run tests/lead-api.test.ts`
  - Expected: FAIL.
- [ ] **Step 3: Implement `src/lib/lead.ts` and `src/pages/api/lead.ts`**
- [ ] **Step 4: Run test suite to verify GREEN and commit**
  - Run: `npx vitest run`
  - Expected: All tests PASS. Commit lead API.

---

### Task 5: Swiss Architectural Design System, Fonts, Motion Controller & React 19 / Three.js Islands

**Files:**
- Create: `src/styles/global.css`, `src/scripts/motion.ts`, `src/components/BrandMark.astro`, `src/components/ServiceDiagram.astro`, `src/components/Footer.astro`, `src/components/islands/HeaderNav.tsx`, `src/components/islands/HeroTopologyCanvas.tsx`, `src/components/islands/ServiceMatrix.tsx`, `src/components/islands/ProjectBriefWizard.tsx`, `src/layouts/BaseLayout.astro`
- Test: `tests/design-and-motion.test.ts`

**Interfaces:**
- Consumes: `src/lib/i18n.ts`, `src/lib/seo.ts`, `src/lib/schema.ts`, `src/data/*`, `src/lib/lead.ts`.
- Produces: Complete layout shell (`BaseLayout.astro`), Swiss design tokens (`global.css`), Lenis+GSAP runtime (`motion.ts`), and 4 React 19 interactive islands.

- [ ] **Step 1: Write failing test `tests/design-and-motion.test.ts`**
  - Assert `src/styles/global.css` defines Obsidian `#0B0C0F`, Alabaster `#F4F3EE`, Signal Vermilion `#E63E1C`, imports Onest/Golos Text/JetBrains Mono, contains zero violet/purple hex colors, styles `:user-invalid`, and honors `prefers-reduced-motion`; assert `HeroTopologyCanvas.tsx` includes Pause/Play control (`aria-label`) and `prefers-reduced-motion` guard; assert `HeaderNav.tsx` renders native `<dialog>` drawer and `UZ`/`RU`/`EN` locale switcher links.
- [ ] **Step 2: Run test to verify RED**
  - Run: `npx vitest run tests/design-and-motion.test.ts`
  - Expected: FAIL.
- [ ] **Step 3: Implement `src/styles/global.css`, `src/scripts/motion.ts`, `BrandMark.astro`, `ServiceDiagram.astro`, `Footer.astro`, `BaseLayout.astro`, and the 4 React 19 islands (`HeaderNav.tsx`, `HeroTopologyCanvas.tsx`, `ServiceMatrix.tsx`, `ProjectBriefWizard.tsx`)**
  - Apply modern-web-guidance patterns verbatim: modal `<dialog>` mobile drawer with Escape & backdrop click dismissal; `:user-invalid` + synced `aria-invalid` & dynamic `aria-describedby` + live-region error announcement in `ProjectBriefWizard.tsx`; WCAG 2.2.2 Pause/Play motion toggle + DPR cap `<= 1.5` + IntersectionObserver sleep in `HeroTopologyCanvas.tsx`; Lenis synced to `gsap.ticker` + `ScrollTrigger.update` with `prefers-reduced-motion` guard in `motion.ts`.
- [ ] **Step 4: Run test suite to verify GREEN and commit**
  - Run: `npx vitest run`
  - Expected: All tests PASS. Commit design system & islands.

---

### Task 6: All Trilingual Public Routes, CMS Detail Pages & Machine-Readable SEO/GEO/AEO Endpoints

**Files:**
- Create: `src/components/views/{HomeView,ServicesView,ServiceDetailView,WorkView,ProjectDetailView,AboutView,ProcessView,InsightsView,InsightDetailView,ContactView,PrivacyView}.astro`
- Create: Root UZ pages (`src/pages/index.astro`, `services/*`, `work/*`, `about.astro`, `process.astro`, `insights/*`, `contact.astro`, `privacy.astro`, `404.astro`) + thin `/ru/*` and `/en/*` wrappers
- Create: `src/pages/robots.txt.ts`, `src/pages/sitemap.xml.ts`, `src/pages/sitemap-pages.xml.ts`, `src/pages/llms.txt.ts`, `src/pages/llms-full.txt.ts`, `src/pages/services.md.ts`, `src/pages/og/[...slug].svg.ts`

**Interfaces:**
- Consumes: `BaseLayout.astro`, `src/lib/content.ts`, `src/lib/seo.ts`, `src/lib/schema.ts`, `src/lib/llms.ts`, `src/components/islands/*`.
- Produces: Every trilingual page route (60+ dynamic & static URLs) plus all technical SEO/GEO/AEO machine-readable endpoints.

- [ ] **Step 1: Build the 11 shared trilingual View components (`src/components/views/*.astro`)**
  - HomeView: Obsidian hero with `HeroTopologyCanvas` + crisp value proposition + primary actions; Andijan agency authority strip; 4-pillar / 12-service `ServiceMatrix`; 5 verified Case Studies editorial showcase; Engineering & Growth Process choreography; Authoritative Insights preview; Visible FAQ accordion (matching `FAQPage` JSON-LD); Interactive `ProjectBriefWizard` CTA band.
  - ServiceDetailView: Answer-first 40–60 word summary block, deliverables grid, standard-vs-AIdesign comparison table, numbered process steps, technical stack & timeline specs, natural-language FAQs, related services internal linking, pre-selected inquiry CTA.
  - Work/ProjectDetailView, AboutView, ProcessView, Insights/InsightDetailView, ContactView, PrivacyView (`O'RQ-547`).
- [ ] **Step 2: Wire UZ root pages + `/ru/*` + `/en/*` route wrappers + `404.astro`**
- [ ] **Step 3: Implement `robots.txt.ts`, `sitemap.xml.ts`, `sitemap-pages.xml.ts`, `llms.txt.ts`, `llms-full.txt.ts`, `services.md.ts`, `og/[...slug].svg.ts`**
- [ ] **Step 4: Run `npm run check`, `npm test`, and `npm run build`**
  - Expected: 0 TypeScript/Astro errors, all unit tests PASS, production Cloudflare Worker build exits 0. Commit routes & SEO/GEO/AEO endpoints.

---

### Task 7: Live Smoke Verification, Headless Visual QA, Final Code Review, GitHub Push & Cloudflare Deployment

**Files:**
- Create: `tests/smoke-e2e.mjs` (verifies live local dev/preview server responses, status codes, JSON-LD parsing, reciprocal `hreflang`, `/robots.txt`, `/sitemap.xml`, `/sitemap-pages.xml`, `/llms.txt`, `/llms-full.txt`, `/services.md`, `POST /api/lead`, `/_emdash/admin` non-404)

- [ ] **Step 1: Run full automated suite (`npm test`, `npm run seed:validate`, `npm run check`, `npm run build`)**
- [ ] **Step 2: Run live local server smoke verification (`node tests/smoke-e2e.mjs`) + headless visual QA across `1440px`, `768px`, `390px`, `320px` (checking zero horizontal overflow, zero console errors, loaded fonts, rendered SVG/Three.js, keyboard drawer)**
- [ ] **Step 3: Dispatch fresh whole-branch code reviewer subagent & fix any Critical/Important findings with TDD**
- [ ] **Step 4: GitHub (`aidesign/aidesign.uz`) archive & push**
  - Create `legacy-archive` branch preserving the Sept 2026 `index.html`, then push the new `main` branch cleanly to `https://github.com/aidesign/aidesign.uz`.
- [ ] **Step 5: Provision Cloudflare D1 (`aidesign-uz`) + R2 (`aidesign-uz-media`) + Worker secret (`EMDASH_ENCRYPTION_KEY`) and run live `npx wrangler deploy`**
  - Verify live `workers.dev` URL responds HTTP `200` on `/`, `/ru`, `/en`, `/services/odoo-erp`, `/llms.txt`, `/robots.txt`, and `/_emdash/admin` returns setup redirect / `200` (not `404`).
