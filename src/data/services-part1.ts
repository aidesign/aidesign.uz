import type { ServiceDefinition } from "./services-types";

export const SERVICES_PART_1: ServiceDefinition[] = [
  {
    slug: "custom-web-webflow",
    code: "01",
    pillar: "engineering",
    sortOrder: 1,
    techStack: ["Astro", "Webflow", "Cloudflare Workers", "EmDash CMS", "Tailwind CSS", "GSAP"],
    locales: {
      uz: {
        title: "Veb-sayt va Webflow ishlab chiqish",
        tagline: "Tezkor, koʻp tilli va SEO/GEO talablariga tayyor korporativ hamda mahsulot veb-saytlari.",
        answerSummary:
          "AIdesign Andijon va Oʻzbekiston bizneslari hamda xalqaro startaplar uchun shablonsiz korporativ saytlar va Webflow platformalarini yaratadi. Har bir sayt server tomonida renderlanadi, Core Web Vitals boʻyicha yuqori tezlikka erishadi, uch tilda (UZ/RU/EN) ishlaydi va birinchi kundan Google, Yandex hamda AI qidiruv tizimlarida indekslanadi.",
        timeline: "3–8 hafta",
        engagementModel: "Qatʼiy bosqichli loyiha",
        deliverables: [
          {
            title: "Individual UI arxitektura",
            description: "Tayyor shablonlarsiz brend va savdo voronkasiga mos Figma tizimi va responsiv sahifalar.",
          },
          {
            title: "Astro / Webflow / EmDash CMS",
            description: "Jamoangiz dasturchisiz matn, keys va sahifalarni yangilay oladigan boshqaruv paneli.",
          },
          {
            title: "Core Web Vitals & Edge hosting",
            description: "Cloudflare Workers yoki Webflow CDN orqali mobil tarmoqlarda ham 1 soniyagacha yuklanish.",
          },
          {
            title: "Texnik SEO, Schema va CRM ulanish",
            description: "JSON-LD, hreflang, sitemap, Telegram va CRM lid yuborish avtomatizatsiyasi.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Arxitektura",
            typical: "Ogʻir tayyor shablon va koʻp plaginlar",
            aidesign: "Noldan yozilgan toza Astro/Webflow tizimi",
          },
          {
            criterion: "Qidiruv va AI koʻrinish",
            typical: "Faqat bazaviy meta teglar",
            aidesign: "Toʻliq JSON-LD, hreflang, sitemap va llms.txt",
          },
          {
            criterion: "Mobil tezlik",
            typical: "Sekin skriptlar, LCP 4–6 soniya",
            aidesign: "Yengil HTML-first yuklanish, optimallashtirilgan media",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Struktura va semantika",
            detail: "Sahifalar ierarxiyasi, maqsadli kalit soʻzlar va konversiya nuqtalarini loyihalaymiz.",
          },
          {
            step: "02",
            title: "Dizayn va interaktivlik",
            detail: "Figma tizimi, tipografika, mobil koʻrinish va kerakli mikro-animatsiyalarni tasdiqlaymiz.",
          },
          {
            step: "03",
            title: "Kod, CMS va QA tekshiruv",
            detail: "Astro/Webflow ishlab chiqish, CRM/Telegram integratsiyasi, brauzer va tezlik testi.",
          },
        ],
        faqs: [
          {
            question: "Webflow yoki Astro + EmDash — qay biri biznesim uchun yaxshiroq?",
            answer:
              "Marketing jamoasi vizual tahrirchini xohlasa Webflow qulay. Yuqori yuklama, koʻp tilli SEO/GEO/AEO, Cloudflare Workers tezligi va individual API integratsiyalari kerak boʻlsa Astro + EmDash eng kuchli yechimdir.",
          },
          {
            question: "Sayt oʻzbek, rus va ingliz tillarida ishlaydimi?",
            answer:
              "Ha. Barcha sahifalar, CMS kontenti, URL manzillar, hreflang teglari va qidiruv xaritalari uch tilda toʻliq moslashtiriladi.",
          },
          {
            question: "Ishga tushirilgandan keyin saytni oʻzimiz yangilay olamizmi?",
            answer:
              "Albatta. Qulay admin paneli orqali yangi xizmatlar, loyihalar va maqolalarni dasturchisiz kiritishni oʻrgatamiz.",
          },
        ],
        bodyParagraphs: [
          "Zamonaviy korporativ sayt faqat vizitka emas — u savdo boʻlimi, SEO/GEO manbasi va CRM voronkasining asosiy kirish nuqtasidir.",
          "AIdesign har bir loyihani Oʻzbekiston mobil interneti va xalqaro qidiruv algoritmlarini hisobga olib quradi: tezkor birinchi chizilish, toza semantik HTML, aniq konversiya tugmalari va Telegram/CRM integratsiyasi.",
        ],
      },
      ru: {
        title: "Разработка сайтов и Webflow",
        tagline: "Быстрые многоязычные корпоративные сайты и Webflow-платформы без шаблонов.",
        answerSummary:
          "AIdesign проектирует и разрабатывает кастомные сайты на Astro, EmDash CMS и Webflow для компаний в Андижане, Узбекистане и международных стартапов. Каждый проект создаётся с серверным HTML, высокой скоростью Core Web Vitals, поддержкой UZ/RU/EN и полной технической базой под Google, Яндекс и AI-поиск.",
        timeline: "3–8 недель",
        engagementModel: "Фиксированный проект по этапам",
        deliverables: [
          {
            title: "Индивидуальная архитектура и UX/UI",
            description: "Дизайн-система в Figma без готовых тем, заточенная под позиционирование и заявки.",
          },
          {
            title: "Разработка на Astro / Webflow / EmDash",
            description: "Удобная CMS для редактирования услуг, кейсов и статей без привлечения программиста.",
          },
          {
            title: "Скорость и Edge-хостинг",
            description: "Размещение на Cloudflare Workers или Webflow CDN со стабильной загрузкой на мобильных сетях.",
          },
          {
            title: "SEO, JSON-LD и интеграция с CRM",
            description: "Полная разметка Schema.org, hreflang, sitemap, отправка заявок в Telegram и CRM.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Кодовая база",
            typical: "Перегруженный шаблон и десятки плагинов",
            aidesign: "Чистая модульная архитектура Astro/Webflow",
          },
          {
            criterion: "SEO и AI-поиск",
            typical: "Базовые title и description",
            aidesign: "JSON-LD @graph, hreflang, sitemap, llms.txt",
          },
          {
            criterion: "Производительность",
            typical: "Медленный рендер и высокий LCP",
            aidesign: "Серверный HTML, сжатая графика и строгий JS-бюджет",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Структура и семантика",
            detail: "Проектируем карту страниц, поисковые кластеры и сценарии конверсии.",
          },
          {
            step: "02",
            title: "Дизайн-система",
            detail: "Утверждаем визуальный стиль, типографику кириллицы/латиницы и адаптив.",
          },
          {
            step: "03",
            title: "Разработка и QA",
            detail: "Собираем фронтенд, CMS, формы заявок и проверяем сайт в реальных браузерах.",
          },
        ],
        faqs: [
          {
            question: "Что выбрать: Webflow или Astro + EmDash на Cloudflare?",
            answer:
              "Webflow удобен, если команда маркетинга хочет визуальный конструктор. Для максимальной скорости, сложной многоязычности UZ/RU/EN, кастомного API и SEO/GEO/AEO лучше подходит Astro + EmDash.",
          },
          {
            question: "Поддерживаются ли сразу узбекский, русский и английский языки?",
            answer:
              "Да. Все разделы, URL, метаданные и карты сайта проектируются под три языка с взаимными тегами hreflang.",
          },
          {
            question: "Сможет ли наша команда обновлять контент самостоятельно?",
            answer:
              "Да. После запуска передаём удобную админ-панель и короткую инструкцию для редакторов.",
          },
        ],
        bodyParagraphs: [
          "Корпоративный сайт должен работать как полноценный инструмент продаж и доверия — быстро открываться с телефона, чётко отвечать на запросы клиентов и автоматически передавать лиды в CRM.",
          "Мы не используем перекупленные шаблоны: каждый сайт проектируется под реальную структуру услуг, языковые рынки и требования Google, Яндекса и генеративных поисковых систем.",
        ],
      },
      en: {
        title: "Custom Web & Webflow Development",
        tagline: "Template-free corporate websites and Webflow platforms engineered for speed and conversion.",
        answerSummary:
          "AIdesign builds custom corporate websites, marketing platforms, and Webflow architectures for businesses in Andijan, across Uzbekistan, and globally. Every build ships with server-rendered semantic HTML, sub-second Core Web Vitals, clean trilingual routing (UZ/RU/EN), and production SEO/GEO/AEO markup from day one.",
        timeline: "3–8 weeks",
        engagementModel: "Fixed-milestone delivery",
        deliverables: [
          {
            title: "Bespoke Architecture & UX/UI",
            description: "Zero-template Figma design systems aligned with your offer hierarchy and conversion goals.",
          },
          {
            title: "Astro / Webflow / EmDash Build",
            description: "Structured CMS collections so non-technical editors update services, cases, and guides cleanly.",
          },
          {
            title: "Edge Performance & Core Web Vitals",
            description: "Cloudflare Workers or Webflow CDN deployment tuned for mobile networks and instant paint.",
          },
          {
            title: "Technical SEO & Lead Routing",
            description: "JSON-LD entity graphs, reciprocal hreflang, XML sitemaps, and Telegram/CRM lead delivery.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Architecture",
            typical: "Bloated theme with plugin debt",
            aidesign: "Clean, modular Astro/Webflow codebase",
          },
          {
            criterion: "Search & AI Visibility",
            typical: "Basic title tags only",
            aidesign: "SSR JSON-LD @graph, hreflang, sitemap & llms.txt",
          },
          {
            criterion: "Mobile Performance",
            typical: "Heavy scripts and layout shift",
            aidesign: "HTML-first rendering with strict JS & WebGL budgets",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "IA & Search Mapping",
            detail: "Define page hierarchy, conversion paths, and multilingual SEO/GEO keyword clusters.",
          },
          {
            step: "02",
            title: "Design System & Prototypes",
            detail: "Lock typography across Latin/Cyrillic, responsive grids, and restrained interaction choreography.",
          },
          {
            step: "03",
            title: "Engineering & Verification",
            detail: "Build CMS collections, lead APIs, automated checks, and multi-viewport QA before launch.",
          },
        ],
        faqs: [
          {
            question: "Should we choose Webflow or Astro + EmDash on Cloudflare?",
            answer:
              "Choose Webflow if your marketing team prefers visual canvas editing. Choose Astro + EmDash on Cloudflare Workers when you need edge speed, custom APIs, deep trilingual SEO/GEO/AEO, and zero SaaS seat lock-in.",
          },
          {
            question: "Do you build multilingual UZ / RU / EN sites?",
            answer:
              "Yes. We engineer native trilingual architectures with reciprocal hreflang, localized sitemaps, and clean Cyrillic + Latin typography.",
          },
          {
            question: "Can our team manage pages without a developer?",
            answer:
              "Yes. Every site ships with a structured CMS dashboard and brief handoff training for your editors.",
          },
        ],
        bodyParagraphs: [
          "A serious company website is an operational growth asset — it frames authority, captures high-intent search and AI-assistant traffic, and routes qualified leads straight into your sales workflow.",
          "Our engineering standard prioritizes clean semantic markup, maintainable CMS schemas, and measurable performance across both Uzbekistan mobile connections and global markets.",
        ],
      },
    },
  },
  {
    slug: "web-apps-telegram-bots",
    code: "02",
    pillar: "engineering",
    sortOrder: 2,
    techStack: ["TypeScript", "React 19", "Cloudflare Workers", "PostgreSQL / D1", "Telegram Mini Apps", "Payme / Click"],
    locales: {
      uz: {
        title: "Veb-ilovalar, SaaS va Telegram botlar",
        tagline: "Shaxsiy kabinetlar, SaaS servislar, Telegram Mini Apps va toʻlov integratsiyalari.",
        answerSummary:
          "AIdesign biznes jarayonlarini avtomatlashtiruvchi veb-ilovalar, B2B/B2C SaaS platformalar hamda Telegram bot va Mini App yechimlarini ishlab chiqadi. Tizimlar Payme, Click, Uzum, CRM va ombor APIʼlari bilan integratsiya qilinib, Oʻzbekiston foydalanuvchilari uchun qulay interfeysda ishlaydi.",
        timeline: "4–12 hafta",
        engagementModel: "Sprint asosida yoki qatʼiy MVP",
        deliverables: [
          {
            title: "SaaS va mijoz kabinetlari",
            description: "Rollar, buyurtma boshqaruvi, analitika panellari va xavfsiz autentifikatsiya.",
          },
          {
            title: "Telegram Bot & Mini App (WebApp)",
            description: "Telegram ichida katalog, buyurtma, bron qilish, qoʻllab-quvvatlash va bildirishnomalar.",
          },
          {
            title: "Toʻlov va tashqi API integratsiyasi",
            description: "Payme, Click, Uzum, SMS shlyuzlar, Odoo va 1C bilan ikki tomonlama maʼlumot almashinuvi.",
          },
          {
            title: "Masshtablanuvchi backend & CI/CD",
            description: "TypeScript API, maʼlumotlar bazasi migratsiyalari, loglar va monitoring.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Telegram yechimlari",
            typical: "Oddiy konstruktor bot, cheklangan mantiq",
            aidesign: "Toʻliq Mini App + backend + CRM/toʻlov sinxronizatsiyasi",
          },
          {
            criterion: "Ishonchlilik",
            typical: "Testlarsiz kod, xatolarda toʻxtab qolish",
            aidesign: "Avtomatlashtirilgan testlar, validatsiya va monitoring",
          },
          {
            criterion: "Egalik huquqi",
            typical: "Uchinchi tomon platformasiga bogʻliqlik",
            aidesign: "100% sizga tegishli Git repozitoriy va hujjatlar",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Texnik spetsifikatsiya va DB sxemasi",
            detail: "Foydalanuvchi rollari, API kontraktlari va maʼlumotlar modelini belgilaymiz.",
          },
          {
            step: "02",
            title: "Iterativ MVP ishlab chiqish",
            detail: "Har 1–2 haftada sinab koʻrish mumkin boʻlgan ishchi modullarni topshiramiz.",
          },
          {
            step: "03",
            title: "Integratsiya va ishga tushirish",
            detail: "Toʻlov tizimlari, webhooklar, xavfsizlik tekshiruvi va production deploy.",
          },
        ],
        faqs: [
          {
            question: "Telegram Mini App orqali Payme va Click toʻlovlarini qabul qilish mumkinmi?",
            answer:
              "Ha. Biz Telegram Mini App ichida toʻliq savat, buyurtma rasmiylashtirish hamda Payme, Click yoki Uzum toʻlov shlyuzlarini xavfsiz ulaymiz.",
          },
          {
            question: "Mavjud Odoo yoki CRM tizimimizga bot ulay olasizmi?",
            answer:
              "Ha. Buyurtmalar, qoldiqlar va mijoz statuslarini real vaqtda Odoo, amoCRM, Bitrix24 yoki individual ERP bilan sinxronlashtiramiz.",
          },
          {
            question: "MVP versiyani qancha muddatda chiqarish mumkin?",
            answer:
              "Telegram bot va boshqaruv paneli 3–5 haftada, toʻliq SaaS MVP esa odatda 6–10 haftada ishga tushadi.",
          },
        ],
        bodyParagraphs: [
          "Oʻzbekiston bozorida mijozlarning katta qismi xizmat va savdo bilan aynan Telegram orqali muloqot qiladi. Kuchli Telegram Mini App + veb-kabinet kombinatsiyasi buyurtma olish tezligini keskin oshiradi.",
          "Biz startaplar va korporativ mijozlar uchun barqaror TypeScript backend, zamonaviy React/Astro interfeys va ishonchli API integratsiyalarini quramiz.",
        ],
      },
      ru: {
        title: "Веб-приложения, SaaS и Telegram-боты",
        tagline: "Личные кабинеты, SaaS-сервисы, Telegram Mini Apps и платёжные интеграции.",
        answerSummary:
          "AIdesign разрабатывает веб-приложения, SaaS-платформы, Telegram-боты и Telegram Mini Apps для бизнеса в Андижане, Узбекистане и на международных рынках. Мы связываем интерфейс с Payme, Click, Uzum, CRM, Odoo и складскими системами через надёжный TypeScript-бэкенд.",
        timeline: "4–12 недель",
        engagementModel: "Спринты или фиксированный MVP",
        deliverables: [
          {
            title: "SaaS и личные кабинеты",
            description: "Ролевая модель, биллинг, аналитические панели и безопасная авторизация.",
          },
          {
            title: "Telegram Bot и Mini App (WebApp)",
            description: "Каталог, оформление заказа, запись, уведомления и поддержка прямо внутри Telegram.",
          },
          {
            title: "Интеграции платежей и API",
            description: "Двусторонняя синхронизация с Payme, Click, Uzum, SMS-шлюзами, Odoo и 1С.",
          },
          {
            title: "Надёжный backend и CI/CD",
            description: "Типизированный API, миграции БД, автоматические тесты и наблюдаемость.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Telegram-решения",
            typical: "Бот на конструкторе с жёсткими лимитами",
            aidesign: "Кастомный Mini App + API + синхронизация с CRM/ERP",
          },
          {
            criterion: "Надёжность кода",
            typical: "Нет тестов, падения при пиковой нагрузке",
            aidesign: "Строгая валидация, автотесты и логирование ошибок",
          },
          {
            criterion: "Владение продуктом",
            typical: "Зависимость от чужого SaaS-конструктора",
            aidesign: "Полный исходный код в вашем Git-репозитории",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Архитектура и модель данных",
            detail: "Проектируем роли, схему БД, API-контракты и UX-сценарии.",
          },
          {
            step: "02",
            title: "Сборка итерациями",
            detail: "Показываем рабочие модули каждые 1–2 недели на тестовом стенде.",
          },
          {
            step: "03",
            title: "Интеграция и релиз",
            detail: "Подключаем платежи, вебхуки, проводим нагрузочное и security-тестирование.",
          },
        ],
        faqs: [
          {
            question: "Можно ли принимать оплату через Payme и Click прямо в Telegram Mini App?",
            answer:
              "Да. Встраиваем корзину, расчёт доставки и безопасную оплату через Payme, Click или Uzum с автообновлением статуса заказа.",
          },
          {
            question: "Интегрируете ли боты с Odoo, 1С или нашей CRM?",
            answer:
              "Да. Передаём заявки, остатки и статусы в реальном времени через API или вебхуки.",
          },
          {
            question: "Сколько занимает запуск рабочего MVP?",
            answer:
              "Telegram-бот с админкой — 3–5 недель, полноценный веб-сервис или SaaS MVP — 6–10 недель.",
          },
        ],
        bodyParagraphs: [
          "В Узбекистане Telegram фактически заменяет десятки разрозненных приложений. Связка Telegram Mini App + веб-панель позволяет принимать заказы и обслуживать клиентов без барьера установки.",
          "Мы разрабатываем кастомные веб-приложения и SaaS-продукты с чистым исходным кодом, прозрачной архитектурой и готовностью к росту аудитории.",
        ],
      },
      en: {
        title: "Web Apps, SaaS & Telegram Bots",
        tagline: "Customer portals, SaaS platforms, Telegram Mini Apps & local/global payment APIs.",
        answerSummary:
          "AIdesign engineers custom web applications, B2B/B2C SaaS platforms, and Telegram Bots & Mini Apps tailored to Uzbekistan and international workflows. We integrate Payme, Click, Uzum, Stripe, Odoo, and external APIs into resilient TypeScript backends built for real operational load.",
        timeline: "4–12 weeks",
        engagementModel: "Iterative sprints or fixed-scope MVP",
        deliverables: [
          {
            title: "SaaS & Client Portals",
            description: "Role-based access control, operational dashboards, billing flows, and clean state management.",
          },
          {
            title: "Telegram Bots & Mini Apps",
            description: "In-Telegram commerce, booking, support routing, and live status notifications.",
          },
          {
            title: "Payment & ERP Integrations",
            description: "Reliable connectors for Payme, Click, Uzum, Stripe, Odoo, 1C, and webhooks.",
          },
          {
            title: "Tested Backend & CI/CD",
            description: "TypeScript APIs, schema migrations, observability logs, and zero-lock-in Git ownership.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Telegram Automation",
            typical: "No-code bot builder with rigid limits",
            aidesign: "Custom Mini App + API + live CRM/ERP sync",
          },
          {
            criterion: "Engineering Quality",
            typical: "Untested scripts that break under load",
            aidesign: "Typed APIs, automated tests, and structured telemetry",
          },
          {
            criterion: "Ownership",
            typical: "Locked inside third-party subscriptions",
            aidesign: "100% client-owned repository and documentation",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Domain & API Specification",
            detail: "Model entities, permissions, external webhooks, and core user journeys.",
          },
          {
            step: "02",
            title: "Bi-Weekly Working Increments",
            detail: "Ship testable features on staging every 1–2 weeks for rapid validation.",
          },
          {
            step: "03",
            title: "QA, Payments & Launch",
            detail: "Verify payment flows, edge cases, security boundaries, and production observability.",
          },
        ],
        faqs: [
          {
            question: "Can you integrate Uzbekistan payments like Payme and Click into a Telegram Mini App?",
            answer:
              "Yes. We build end-to-end Telegram Mini Apps wired to Payme, Click, Uzum, or Stripe with automatic order reconciliation.",
          },
          {
            question: "Can our web app or bot sync with Odoo or an existing CRM?",
            answer:
              "Yes. We build real-time two-way connectors to Odoo, amoCRM, Bitrix24, or custom ERP APIs.",
          },
          {
            question: "How fast can we ship an MVP?",
            answer:
              "A custom Telegram bot/Mini App with admin controls ships in 3–5 weeks; a full web SaaS MVP typically ships in 6–10 weeks.",
          },
        ],
        bodyParagraphs: [
          "Across Uzbekistan and CIS, Telegram is the primary daily interface for customers and field teams alike. Pairing a fast Telegram Mini App with a custom web backend removes adoption friction immediately.",
          "Every application we ship is cleanly architected in TypeScript with automated verification, clear documentation, and full client repository ownership.",
        ],
      },
    },
  },
  {
    slug: "mobile-apps",
    code: "03",
    pillar: "engineering",
    sortOrder: 3,
    techStack: ["React Native", "Flutter", "TypeScript", "REST / GraphQL", "Push Notifications", "App Store / Google Play"],
    locales: {
      uz: {
        title: "Mobil ilovalar (iOS va Android)",
        tagline: "Savdo, yetkazib berish, xizmat koʻrsatish va korporativ jamoalar uchun iOS va Android ilovalar.",
        answerSummary:
          "AIdesign iOS va Android uchun tezkor kross-platforma mobil ilovalarni (React Native va Flutter) noldan loyihalab ishlab chiqadi. Yetkazib berish, elektron tijorat, bron qilish va dala xodimlari ilovalari CRM/ERP, xarita, push-bildirishnoma va Payme/Click toʻlovlari bilan App Store hamda Google Playʼga chiqariladi.",
        timeline: "8–16 hafta",
        engagementModel: "Bosqichma-bosqich mahsulot ishlab chiqish",
        deliverables: [
          {
            title: "iOS va Android mobil arxitektura",
            description: "Bitta zamonaviy kod bazasida ikki platforma uchun silliq va barqaror ishlash.",
          },
          {
            title: "Mobil UX/UI va oflayn barqarorlik",
            description: "Bir qoʻlda boshqarishga qulay interfeys, keshlash va kuchsiz internetda ham ishlash.",
          },
          {
            title: "Backend, Push, Xarita va Toʻlovlar",
            description: "Geolokatsiya, push-xabarnomalar, Payme/Click/Uzum hamda Odoo/CRM integratsiyasi.",
          },
          {
            title: "App Store va Google Play relizi",
            description: "Moderatsiyadan oʻtkazish, analitika, crash-monitoring va keyingi yangilanishlar.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Ishlash tezligi",
            typical: "Sekin WebView qobiq, qotib ishlash",
            aidesign: "Haqiqiy React Native / Flutter nativ komponentlari",
          },
          {
            criterion: "Doʻkonlarga chiqarish",
            typical: "Faqat APK fayl berib tugatish",
            aidesign: "Toʻliq App Store va Google Play moderatsiyasi + CI/CD",
          },
          {
            criterion: "Biznes integratsiyasi",
            typical: "Alohida ishlaydigan izolyatsiyalangan ilova",
            aidesign: "Odoo, CRM, ombor va Telegram bilan yagona ekotizim",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Foydalanuvchi oqimlari va prototip",
            detail: "Asosiy ekranlar, navigatsiya va API talablarini interaktiv Figma prototipida tekshiramiz.",
          },
          {
            step: "02",
            title: "Mobil va backend ishlab chiqish",
            detail: "iOS va Android test versiyalarini TestFlight va Firebase orqali muntazam taqdim etamiz.",
          },
          {
            step: "03",
            title: "QA, moderatsiya va reliz",
            detail: "Turli telefonlarda sinov, App Store/Google Play nashri va crash monitoring.",
          },
        ],
        faqs: [
          {
            question: "React Native yoki Flutter — qaysi texnologiyani tanlaysiz?",
            answer:
              "Agar veb-platformangiz TypeScript/React asosida boʻlsa React Native umumiy mantiqni ulashishda juda qulay. Murakkab grafik animatsiya yoki mustaqil mobil mahsulotlar uchun Flutter ham ajoyib tanlov — qarorni loyiha talabiga qarab birga qabul qilamiz.",
          },
          {
            question: "App Store va Google Playʼga joylashtirishni oʻzingiz bajarasizmi?",
            answer:
              "Ha. Doʻkon akkauntlarini sozlash, skrishotlar, maxfiylik deklaratsiyasi va Apple/Google tekshiruvidan oʻtishni toʻliq boshqaramiz.",
          },
          {
            question: "Ilova Odoo ERP yoki mavjud 1C bazasi bilan ishlaydimi?",
            answer:
              "Ha. Mahsulot katalogi, narxlar, qoldiqlar va buyurtmalar API orqali avtomatik sinxronlanadi.",
          },
        ],
        bodyParagraphs: [
          "Takroriy buyurtmalar, kuryerlik, loyallik dasturlari yoki dala savdo agentlari uchun mobil ilova eng kuchli ushlab qolish (retention) kanalidir.",
          "AIdesign oddiy WebView emas, haqiqiy mobil tajriba yaratadi — tez ochilish, oflayn kesh, aniq push-stsenariylar va kompaniyangiz ERP/CRM tizimi bilan toʻliq sinxronizatsiya.",
        ],
      },
      ru: {
        title: "Мобильные приложения (iOS и Android)",
        tagline: "Кроссплатформенные приложения на React Native и Flutter для e-commerce, доставки и B2B.",
        answerSummary:
          "AIdesign разрабатывает мобильные приложения под iOS и Android на React Native и Flutter для компаний в Андижане, Узбекистане и СНГ. Мы проектируем мобильный UX/UI, подключаем карты, push-уведомления, Payme/Click/Uzum, синхронизацию с Odoo/CRM и полностью ведём публикацию в App Store и Google Play.",
        timeline: "8–16 недель",
        engagementModel: "Поэтапная продуктовая разработка",
        deliverables: [
          {
            title: "Приложения под iOS и Android",
            description: "Единая архитектура на React Native или Flutter с плавной нативной работой.",
          },
          {
            title: "Мобильный UX/UI и офлайн-режим",
            description: "Эргономика под одну руку, кэширование и устойчивость при слабом мобильном интернете.",
          },
          {
            title: "Backend, карты, Push и оплата",
            description: "Геолокация, сегментированные push-уведомления, Payme/Click/Uzum и API к ERP/CRM.",
          },
          {
            title: "Публикация в App Store и Google Play",
            description: "Подготовка сборок, прохождение модерации, аналитика и мониторинг сбоев.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Качество интерфейса",
            typical: "Медленная обёртка WebView поверх сайта",
            aidesign: "Настоящие нативные компоненты React Native / Flutter",
          },
          {
            criterion: "Выход в сторы",
            typical: "Передача сырого APK без публикации",
            aidesign: "Полное прохождение ревью App Store и Google Play",
          },
          {
            criterion: "Связка с бизнесом",
            typical: "Изолированное приложение без учёта",
            aidesign: "Единый контур с Odoo ERP, складом, CRM и Telegram",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Сценарии и прототип",
            detail: "Прорабатываем экраны, навигацию и API-контракты в интерактивном прототипе.",
          },
          {
            step: "02",
            title: "Спринты разработки",
            detail: "Регулярно выкладываем тестовые сборки в TestFlight и Firebase App Distribution.",
          },
          {
            step: "03",
            title: "Тестирование и релиз",
            detail: "Проверка на реальных устройствах, публикация в сторах и настройка телеметрии.",
          },
        ],
        faqs: [
          {
            question: "Что вы используете — React Native или Flutter?",
            answer:
              "Выбираем стек под задачу: React Native отлично стыкуется с TypeScript/веб-экосистемой, Flutter идеален для кастомной графики и автономных мобильных продуктов.",
          },
          {
            question: "Вы сами публикуете приложение в App Store и Google Play?",
            answer:
              "Да. Берём на себя подготовку аккаунтов разработчика, метаданных, приватности и прохождение модерации.",
          },
          {
            question: "Можно ли связать приложение с Odoo или 1С?",
            answer:
              "Да. Остатки, цены, заказы и статусы доставки синхронизируются с вашей учётной системой через API.",
          },
        ],
        bodyParagraphs: [
          "Для доставки, ритейла, программ лояльности и выездных сотрудников собственное мобильное приложение напрямую увеличивает частоту повторных заказов и управляемость операций.",
          "Мы создаём мобильные продукты с продуманным UX, стабильной работой при нестабильной сети и прозрачной интеграцией с корпоративной инфраструктурой.",
        ],
      },
      en: {
        title: "Mobile Apps (iOS & Android)",
        tagline: "Production React Native & Flutter applications built for commerce, logistics, and operations.",
        answerSummary:
          "AIdesign designs and builds cross-platform iOS and Android mobile apps using React Native and Flutter for companies in Uzbekistan and global markets. Every app ships with native-grade performance, offline resilience, push notifications, local/global payments, Odoo/CRM API sync, and full App Store & Google Play release management.",
        timeline: "8–16 weeks",
        engagementModel: "Milestone-based product engineering",
        deliverables: [
          {
            title: "iOS & Android Engineering",
            description: "Single maintainable React Native or Flutter codebase with smooth native navigation.",
          },
          {
            title: "Mobile UX/UI & Offline Caching",
            description: "Thumb-friendly ergonomics and resilient local caching for variable mobile connectivity.",
          },
          {
            title: "Backend, Maps, Push & Payments",
            description: "Geolocation, targeted push flows, Payme/Click/Stripe, and two-way ERP/CRM sync.",
          },
          {
            title: "App Store & Google Play Launch",
            description: "Store compliance, review submission, crash telemetry, and automated release pipelines.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Runtime Quality",
            typical: "Sluggish WebView wrapper",
            aidesign: "Native-rendered React Native / Flutter architecture",
          },
          {
            criterion: "Store Release",
            typical: "Unpublished binary handoff",
            aidesign: "End-to-end App Store & Google Play approval",
          },
          {
            criterion: "System Integration",
            typical: "Standalone app disconnected from ops",
            aidesign: "Live API integration with Odoo, CRM, inventory & Telegram",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Flows & Interactive Prototype",
            detail: "Validate user journeys, edge states, and backend API schemas before engineering.",
          },
          {
            step: "02",
            title: "Iterative Builds",
            detail: "Deliver testable iOS TestFlight and Android builds every sprint for hands-on review.",
          },
          {
            step: "03",
            title: "Device QA & Store Launch",
            detail: "Cross-device testing, store review approval, analytics, and crash monitoring.",
          },
        ],
        faqs: [
          {
            question: "Do you build with React Native or Flutter?",
            answer:
              "We recommend React Native when sharing TypeScript logic with your web stack, and Flutter when custom graphics or standalone mobile speed is paramount.",
          },
          {
            question: "Do you handle App Store and Google Play review submission?",
            answer:
              "Yes. We manage store listings, privacy declarations, build signing, and review approval end to end.",
          },
          {
            question: "Can the mobile app connect to Odoo ERP or an existing backend?",
            answer:
              "Yes. Catalogs, live stock, pricing, and order statuses sync cleanly via secure REST or GraphQL APIs.",
          },
        ],
        bodyParagraphs: [
          "For delivery, retail loyalty, booking, and field operations, a fast native-feel mobile app turns occasional buyers into repeat customers and gives operations live visibility.",
          "AIdesign engineers real mobile architectures — never sluggish website wrappers — backed by clean APIs, crash monitoring, and direct integration into your business systems.",
        ],
      },
    },
  },
  {
    slug: "odoo-erp",
    code: "04",
    pillar: "enterprise-ai",
    sortOrder: 4,
    techStack: ["Odoo 17 / 18", "Python", "PostgreSQL", "OWL JS", "XML-RPC / REST", "Telegram & 1C Bridges"],
    locales: {
      uz: {
        title: "Odoo ERP joriy etish va moslashtirish",
        tagline: "Savdo, ombor, ishlab chiqarish, moliya va HR jarayonlarini yagona Odoo ERP tizimida birlashtirish.",
        answerSummary:
          "AIdesign Andijon va Oʻzbekiston ishlab chiqarish, ulgurji savdo, distribyutsiya hamda xizmat korxonalari uchun Odoo ERP tizimini toʻliq joriy etadi. Biz biznes jarayonlarini audit qilamiz, CRM, ombor, xarid, ishlab chiqarish (MRP), kassa va hisobot modullarini Oʻzbekiston amaliyotiga moslashtiramiz hamda Telegram, veb-sayt va toʻlov tizimlariga ulaymiz.",
        timeline: "4–14 hafta",
        engagementModel: "Audit → Joriy etish → SLA qoʻllab-quvvatlash",
        deliverables: [
          {
            title: "Biznes-jarayon auditi va Gap-tahlil",
            description: "Mavjud Excel, 1C va qoʻlda yuritilayotgan jarayonlarni Odoo modullariga xaritlash.",
          },
          {
            title: "Odoo modullarini sozlash va lokalizatsiya",
            description: "CRM, Savdo, Ombor (WMS), Xarid, Ishlab chiqarish (MRP), POS, Moliya va HR.",
          },
          {
            title: "Individual Python / OWL modullari",
            description: "Korxonangizga xos hisobotlar, narx siyosati, shtrix-kod va valyuta qoidalari.",
          },
          {
            title: "Integratsiya va xodimlarni oʻqitish",
            description: "Veb-sayt, Telegram bot, Payme/Click, 1C koʻpriklari, migratsiya va jamoa treningi.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Joriy etish yondashuvi",
            typical: "Standart Odoo oʻrnatib tashlab ketish",
            aidesign: "Audit, jarayon xaritasi, lokalizatsiya va xodimlar treningi",
          },
          {
            criterion: "Mahalliy integratsiyalar",
            typical: "Faqat bazaviy Yevropa modullari",
            aidesign: "Oʻzbekiston soliq/valyuta hisobi, Telegram, Payme/Click, 1C",
          },
          {
            criterion: "Maʼlumotlar koʻchirish",
            typical: "Tartibsiz qoldiqlar va dublikatlar",
            aidesign: "Tozalangan katalog, kontragent va boshlangʻich qoldiqlar migratsiyasi",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Operatsion audit",
            detail: "Ombor, savdo, ishlab chiqarish va rahbariyat hisobot talablarini oʻrganamiz.",
          },
          {
            step: "02",
            title: "Konfiguratsiya va maxsus modullar",
            detail: "Odoo muhitini sozlaymiz, kerakli Python kengaytmalari va integratsiyalarni yozamiz.",
          },
          {
            step: "03",
            title: "Migratsiya, trening va Go-Live",
            detail: "Boshlangʻich bazani koʻchiramiz, xodimlarni oʻqitamiz va jonli ishga tushirishda hamroh boʻlamiz.",
          },
        ],
        faqs: [
          {
            question: "Odoo Community yoki Odoo Enterprise — qaysi biri maʼqul?",
            answer:
              "Odoo Community litsenziya toʻlovisiz kuchli baza beradi va koʻplab kichik-oʻrta korxonalar uchun yetarli. Koʻp kompaniyali buxgalteriya, mobil ilova, Studio va murakkab MRP kerak boʻlsa Enterprise afzal — audit davomida umumiy egalik xarajatini (TCO) hisoblab beramiz.",
          },
          {
            question: "Andijon va Fargʻona vodiysidagi zavod/omborlarga joyiga borib joriy qilasizmi?",
            answer:
              "Ha. Andijondagi ofisimiz tufayli Fargʻona vodiysi va Toshkentdagi korxonalarda joyida audit, shtrix-kod/POS sozlash va xodimlarni oflayn oʻqitishni amalga oshiramiz.",
          },
          {
            question: "Odooʼni mavjud veb-sayt yoki Telegram savdo botimizga ulay olasizmi?",
            answer:
              "Ha. Buyurtmalar, qoldiqlar va mijoz balansi sayt hamda Telegram bot bilan real vaqtda sinxronlanadi.",
          },
        ],
        bodyParagraphs: [
          "Korxona oʻsishi bilan Excel jadvallari va alohida messenjer chatlari boshqaruvni yoʻqotishga olib keladi: ombordagi qoldiq nomaʼlum, debitorlik nazoratsiz, rahbar esa real foydani kechikib koʻradi.",
          "Odoo ERP — butun biznesni yagona bazaga birlashtiruvchi eng moslashuvchan modulli platformadir. AIdesign Odooʼni Oʻzbekiston ishlab chiqarish va savdo haqiqatlariga moslab, haqiqatan ham ishlaydigan tizim sifatida topshiradi.",
        ],
      },
      ru: {
        title: "Внедрение и доработка Odoo ERP",
        tagline: "Единая система учёта продаж, склада, производства, финансов и CRM на базе Odoo.",
        answerSummary:
          "AIdesign внедряет и кастомизирует Odoo ERP для производственных, торговых, дистрибьюторских и сервисных компаний в Андижане и по всему Узбекистану. Мы проводим аудит процессов, настраиваем модули CRM, продаж, склада (WMS), закупок, производства (MRP) и финансов, пишем модули на Python и связываем Odoo с сайтом, Telegram и 1С.",
        timeline: "4–14 недель",
        engagementModel: "Аудит → Внедрение → SLA-сопровождение",
        deliverables: [
          {
            title: "Аудит процессов и Gap-анализ",
            description: "Переносим реальные процессы из Excel и разрозненных программ в понятную архитектуру Odoo.",
          },
          {
            title: "Настройка модулей и локализация",
            description: "CRM, Продажи, Склад (WMS), Закупки, Производство (MRP), POS, Финансы и HR.",
          },
          {
            title: "Кастомная разработка на Python / OWL",
            description: "Управленческие отчёты, прайс-листы, мультивалютность, штрихкоды и печатные формы.",
          },
          {
            title: "Интеграции, миграция и обучение",
            description: "Связка с сайтом, Telegram-ботами, Payme/Click, 1С, перенос остатков и обучение команды.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Подход к внедрению",
            typical: "Установка «коробки» без адаптации",
            aidesign: "Аудит, моделирование процессов, кастомизация и обучение",
          },
          {
            criterion: "Региональные реалии",
            typical: "Неадаптированные европейские шаблоны",
            aidesign: "Мультивалютный учёт, Telegram, Payme/Click, обмен с 1С",
          },
          {
            criterion: "Запуск в работу",
            typical: "Сотрудники возвращаются в Excel",
            aidesign: "Пошаговый ввод ролей, регламенты и сопровождение Go-Live",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Операционный аудит",
            detail: "Фиксируем потоки товаров, денег, заявок и управленческую отчётность.",
          },
          {
            step: "02",
            title: "Настройка и разработка",
            detail: "Разворачиваем контур Odoo, дорабатываем модули на Python и настраиваем интеграции.",
          },
          {
            step: "03",
            title: "Миграция, обучение и запуск",
            detail: "Чистим и переносим справочники и остатки, обучаем отделы и сопровождаем старт.",
          },
        ],
        faqs: [
          {
            question: "Odoo Community или Odoo Enterprise — что выбрать?",
            answer:
              "Community позволяет стартовать без платы за лицензии пользователей. Enterprise оправдан при сложном производстве, расширенном учёте и мобильном приложении — на аудите мы честно считаем совокупную стоимость владения (TCO).",
          },
          {
            question: "Выезжаете ли на предприятия в Андижане и Ферганской долине?",
            answer:
              "Да. Наш офис в Андижане позволяет проводить очный аудит складов и цехов, настраивать сканеры/POS и обучать персонал на месте.",
          },
          {
            question: "Можно ли синхронизировать Odoo с сайтом и Telegram-ботом?",
            answer:
              "Да. Заказы, цены, остатки и статусы клиентов автоматически обмениваются между Odoo, сайтом и Telegram.",
          },
        ],
        bodyParagraphs: [
          "Когда бизнес перерастает таблицы Excel, возникают кассовые разрывы, пересортица на складе и потерянные заявки. Руководитель видит цифры с опозданием на недели.",
          "Odoo ERP объединяет продажи, закупки, склад, производство и финансы в одной системе. AIdesign отвечает за весь цикл внедрения — от архитектуры и локализации до обучения сотрудников и поддержки.",
        ],
      },
      en: {
        title: "Odoo ERP Implementation",
        tagline: "Unify sales, inventory, manufacturing, finance & HR inside a localized Odoo ERP rollout.",
        answerSummary:
          "AIdesign implements and customizes Odoo ERP for manufacturing, distribution, retail, and service enterprises across Andijan, Uzbekistan, and CIS. We handle operational gap analysis, module configuration (CRM, Sales, WMS, Purchasing, MRP, POS, Accounting), custom Python/OWL modules, data migration, Telegram/1C/website bridges, and staff training.",
        timeline: "4–14 weeks",
        engagementModel: "Audit → Implementation → SLA Support",
        deliverables: [
          {
            title: "Operational Audit & Gap Analysis",
            description: "Map real warehouse, sales, and finance workflows before configuring a single screen.",
          },
          {
            title: "Module Rollout & Localization",
            description: "Configure CRM, Sales, Inventory (WMS), Purchasing, MRP, POS, Accounting, and HR.",
          },
          {
            title: "Custom Python & OWL Extensions",
            description: "Executive P&L dashboards, multi-currency rules, barcode scanning, and localized documents.",
          },
          {
            title: "Migration, Integrations & Training",
            description: "Clean catalog/stock migration, website/Telegram/1C connectors, and hands-on team onboarding.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Rollout Discipline",
            typical: "Default install with zero workflow fit",
            aidesign: "Process audit, role mapping, custom modules & training",
          },
          {
            criterion: "Local Ecosystem Fit",
            typical: "Unadapted European defaults",
            aidesign: "Multi-currency rules, Telegram, Payme/Click & 1C bridges",
          },
          {
            criterion: "Adoption",
            typical: "Staff quietly revert to spreadsheets",
            aidesign: "Role-specific SOPs and guided Go-Live hypercare",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Workflow Discovery",
            detail: "Document inventory flows, approvals, pricing rules, and executive reporting requirements.",
          },
          {
            step: "02",
            title: "Configuration & Custom Code",
            detail: "Build staging Odoo instance, Python extensions, and external API integrations.",
          },
          {
            step: "03",
            title: "Migration, Training & Go-Live",
            detail: "Import clean opening balances, train department leads, and monitor live cutover.",
          },
        ],
        faqs: [
          {
            question: "Should we deploy Odoo Community or Odoo Enterprise?",
            answer:
              "Odoo Community eliminates per-user license fees for lean operations, while Enterprise unlocks advanced accounting, Studio, and official mobile apps. We model total cost of ownership during discovery so you pick objectively.",
          },
          {
            question: "Do you provide on-site implementation in Andijan and Uzbekistan?",
            answer:
              "Yes. From our Andijan office we conduct on-site warehouse/factory audits, barcode/POS setup, and in-person staff training across the Fergana Valley and Tashkent.",
          },
          {
            question: "Can Odoo integrate with our website and Telegram bot?",
            answer:
              "Yes. We build real-time connectors syncing orders, live stock, and customer balances across Odoo, your storefront, and Telegram.",
          },
        ],
        bodyParagraphs: [
          "Once a business outgrows spreadsheets and chat threads, inventory drift, delayed financial visibility, and manual reconciliation silently erode margins.",
          "AIdesign turns Odoo into a disciplined operational backbone tailored to Uzbekistan and international trade realities — backed by clean migrations, custom Python modules, and hands-on training.",
        ],
      },
    },
  },
  {
    slug: "crm-erp",
    code: "05",
    pillar: "enterprise-ai",
    sortOrder: 5,
    techStack: ["Custom TypeScript ERP", "PostgreSQL", "amoCRM", "Bitrix24", "IP-Telephony", "Power BI / Metabase"],
    locales: {
      uz: {
        title: "CRM va individual ERP tizimlari",
        tagline: "Savdo voronkasini nazorat qilish va nostandart bizneslar uchun individual ERP platformalar.",
        answerSummary:
          "AIdesign savdo boʻlimlari uchun CRM tizimlarini (amoCRM, Bitrix24 yoki individual CRM) joriy etadi hamda tayyor yechimlarga sigʻmaydigan korxonalar uchun noldan maxsus ERP platformalarini yaratadi. Telefon, Instagram, Telegram, veb-sayt va reklama kanallaridan kelgan har bir lid avtomatik qayd etilib, rahbar panelida real vaqtda koʻrinadi.",
        timeline: "3–16 hafta",
        engagementModel: "CRM integratsiya yoki individual ERP ishlab chiqish",
        deliverables: [
          {
            title: "Omnikanal savdo voronkasi",
            description: "Sayt, Telegram, Instagram Direct, Meta/Google Ads va IP-telefoniya bitta CRMʼda.",
          },
          {
            title: "Individual ERP modullari",
            description: "Tayyor tizimlarga mos kelmaydigan logistika, klinika, taʼlim yoki ishlab chiqarish mantiqi.",
          },
          {
            title: "Avtomatik vazifa va KPI nazorati",
            description: "Menejer javob tezligi, konversiya bosqichlari, eslatmalar va avtomatik hujjat yaratish.",
          },
          {
            title: "Rahbariyat BI boshqaruv paneli",
            description: "Real vaqtdagi savdo, reklama ROI, ombor va kassa koʻrsatkichlari.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Lidlar nazorati",
            typical: "Murojaatlar shaxsiy Telegram va daftarda yoʻqoladi",
            aidesign: "100% avtomatik qayd, menejer SLA nazorati va tarix",
          },
          {
            criterion: "Moslashuvchanlik",
            typical: "Biznesni dastur cheklovlariga majburlash",
            aidesign: "Sizning real jarayonlaringizga mos yigʻilgan CRM/ERP",
          },
          {
            criterion: "Analitika",
            typical: "Oylik qoʻlda yigʻiladigan jadvallar",
            aidesign: "Jonli voronka va kanal kesimida daromad hisoboti",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Savdo va operatsiya xaritasi",
            detail: "Har bir murojaat va buyurtma bosqichini hamda menejerlar rolini aniqlaymiz.",
          },
          {
            step: "02",
            title: "CRM sozlash yoki ERP kodlash",
            detail: "Platformani quramiz, barcha aloqa kanallari, telefoniya va reklama manbalarini ulaymiz.",
          },
          {
            step: "03",
            title: "Jamoani moslashtirish va nazorat",
            detail: "Sotuvchilar va rahbarlarni oʻqitamiz, 30 kun davomida voronka sifatini kuzatamiz.",
          },
        ],
        faqs: [
          {
            question: "Tayyor CRM (amoCRM/Bitrix24/Odoo) yoki noldan individual ERP — qaysi biri toʻgʻri?",
            answer:
              "Standart B2B/B2C savdo uchun tayyor CRM tez va tejamkor. Agar biznes modelingiz noyob hisob-kitob, koʻp bosqichli ishlab chiqarish yoki yuqori litsenziya toʻlovlaridan qochishni talab qilsa, individual TypeScript/PostgreSQL ERP uzoq muddatda foydaliroq.",
          },
          {
            question: "Instagram, Telegram va qoʻngʻiroqlar bitta oynaga tushadimi?",
            answer:
              "Ha. Barcha messenjerlar, sayt formalari, Meta Lead Ads va IP-telefoniya yozuvlari mijoz kartasida yagona tarix boʻlib saqlanadi.",
          },
          {
            question: "Reklama samaradorligini (ROI) CRM orqali koʻrsa boʻladimi?",
            answer:
              "Ha. UTM teglar va reklama kampaniyalari toʻgʻridan-toʻgʻri yakuniy toʻlangan bitimlarga bogʻlanadi.",
          },
        ],
        bodyParagraphs: [
          "Koʻp hollarda reklama byudjeti yetishmasligi emas, kelgan mijozlarning 30–50% qismi qayta aloqasiz yoʻqolib ketishi oʻsishni toʻxtatadi.",
          "Toʻgʻri arxitektura qilingan CRM va ERP tizimi har bir murojaatni, ombor harakatini va pul oqimini shaffof qiladi hamda rahbarga aniq raqamlar asosida qaror chiqarish imkonini beradi.",
        ],
      },
      ru: {
        title: "Разработка и внедрение CRM / ERP",
        tagline: "Управляемые воронки продаж, омниканальный CRM и кастомные ERP-системы под специфику бизнеса.",
        answerSummary:
          "AIdesign внедряет CRM-системы (amoCRM, Bitrix24, Odoo CRM) и разрабатывает индивидуальные ERP-платформы под нестандартные бизнес-процессы в Андижане, Узбекистане и СНГ. Все обращения с сайта, Telegram, Instagram, телефонии и рекламы попадают в единую воронку с контролем менеджеров и сквозной аналитикой.",
        timeline: "3–16 недель",
        engagementModel: "Внедрение CRM или заказная ERP-разработка",
        deliverables: [
          {
            title: "Омниканальная воронка продаж",
            description: "Сайт, Telegram, Instagram Direct, рекламные лиды и IP-телефония в одной карточке клиента.",
          },
          {
            title: "Кастомная ERP-разработка",
            description: "Индивидуальные модули учёта для логистики, клиник, образования, производства и сервиса.",
          },
          {
            title: "Автоматизация задач и SLA",
            description: "Контроль скорости ответа, автопостановка задач, генерация договоров и уведомлений.",
          },
          {
            title: "Управленческие дашборды",
            description: "Сквозная аналитика продаж, окупаемости рекламы, склада и движения средств.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Учёт обращений",
            typical: "Заявки теряются в личных чатах менеджеров",
            aidesign: "100% фиксация лидов, запись звонков и контроль SLA",
          },
          {
            criterion: "Гибкость системы",
            typical: "Ломаете процессы под чужой шаблон",
            aidesign: "CRM/ERP точно повторяет экономику вашей компании",
          },
          {
            criterion: "Отчётность",
            typical: "Ручной сбор таблиц в конце месяца",
            aidesign: "Живые дашборды по воронке и ROMI в реальном времени",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Карта воронки и ролей",
            detail: "Описываем этапы сделки, источники лидов и права доступа сотрудников.",
          },
          {
            step: "02",
            title: "Внедрение или разработка",
            detail: "Настраиваем CRM или пишем кастомную ERP, подключаем каналы связи и автоматизацию.",
          },
          {
            step: "03",
            title: "Обучение и контроль",
            detail: "Обучаем отдел продаж и руководителей, сопровождаем первые недели живой работы.",
          },
        ],
        faqs: [
          {
            question: "Готовая CRM или кастомная ERP с нуля — что выгоднее?",
            answer:
              "Для типового отдела продаж быстрее внедрить amoCRM, Bitrix24 или Odoo. Если бизнес строится на уникальной операционной логике или вы не хотите зависеть от растущих лицензий, индивидуальная ERP окупается быстрее.",
          },
          {
            question: "Объединятся ли Telegram, Instagram и звонки в одной системе?",
            answer:
              "Да. Все переписки, звонки и формы сайта автоматически привязываются к карточке клиента и сделке.",
          },
          {
            question: "Будет ли видна окупаемость рекламы по каждой сделке?",
            answer:
              "Да. Передаём UTM-метки и идентификаторы кампаний Google/Meta/ChatGPT Ads прямо в закрытые сделки CRM.",
          },
        ],
        bodyParagraphs: [
          "Во многих компаниях главная точка роста — не увеличение рекламного бюджета, а устранение потерь на этапе обработки лидов и операционного учёта.",
          "Мы выстраиваем CRM и ERP так, чтобы каждый клиент, звонок, договор и платёж фиксировались автоматически, а собственник видел реальную картину бизнеса в реальном времени.",
        ],
      },
      en: {
        title: "Custom CRM & ERP Systems",
        tagline: "Omnichannel sales pipelines and bespoke ERP software built around your exact operations.",
        answerSummary:
          "AIdesign implements CRM platforms (amoCRM, Bitrix24, Odoo) and engineers custom ERP software from scratch when off-the-shelf tools fall short. We unify website forms, Telegram, Instagram, IP telephony, and ad channels into a single accountable pipeline backed by real-time executive reporting.",
        timeline: "3–16 weeks",
        engagementModel: "CRM rollout or bespoke ERP engineering",
        deliverables: [
          {
            title: "Omnichannel Lead Pipeline",
            description: "Capture website forms, Telegram, Instagram DMs, ad leads, and call recordings in one CRM.",
          },
          {
            title: "Bespoke ERP Engineering",
            description: "Custom TypeScript/PostgreSQL systems for logistics, clinics, education, or specialized factories.",
          },
          {
            title: "Workflow & SLA Automation",
            description: "Automated task assignment, response-time alerts, document generation, and approval chains.",
          },
          {
            title: "Executive BI Dashboards",
            description: "Real-time visibility across conversion rates, channel attribution, cash flow, and inventory.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Lead Accountability",
            typical: "Inquiries vanish in personal chats",
            aidesign: "100% logged pipeline with response-time SLAs",
          },
          {
            criterion: "Process Fit",
            typical: "Forcing operations into rigid software",
            aidesign: "Workflows engineered around your real business rules",
          },
          {
            criterion: "Reporting",
            typical: "Manual month-end spreadsheet assembly",
            aidesign: "Live pipeline & revenue attribution dashboards",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Pipeline & Operations Blueprint",
            detail: "Define deal stages, permissions, data entities, and required third-party connectors.",
          },
          {
            step: "02",
            title: "Build & Omnichannel Wiring",
            detail: "Configure CRM or build custom ERP modules, integrating telephony, messengers, and ad tracking.",
          },
          {
            step: "03",
            title: "Adoption & Optimization",
            detail: "Train sales and operations leads and monitor pipeline hygiene through rollout.",
          },
        ],
        faqs: [
          {
            question: "When should we choose custom ERP over amoCRM, Bitrix24, or Odoo?",
            answer:
              "Use packaged CRM/Odoo for standard sales and inventory workflows. Choose bespoke ERP when specialized domain logic, unique pricing/production rules, or per-seat licensing scale make custom software cleaner and cheaper long term.",
          },
          {
            question: "Will Telegram, Instagram, and phone calls feed into one timeline?",
            answer:
              "Yes. Every touchpoint attaches automatically to the unified customer record.",
          },
          {
            question: "Can we track closed revenue back to Google, Meta, and ChatGPT Ads?",
            answer:
              "Yes. We pass attribution metadata from initial click through closed deals inside your CRM.",
          },
        ],
        bodyParagraphs: [
          "Revenue leaks most often happen between marketing click and sales follow-up — or between signed order and operational fulfillment.",
          "AIdesign builds disciplined CRM and ERP infrastructure that gives sales teams clear daily queues and gives leadership real-time operational truth.",
        ],
      },
    },
  },
  {
    slug: "ai-automation",
    code: "06",
    pillar: "enterprise-ai",
    sortOrder: 6,
    techStack: ["OpenAI / Gemini / Claude APIs", "RAG Knowledge Bases", "n8n / Custom Workers", "Telegram AI Agents", "Odoo / CRM Webhooks"],
    locales: {
      uz: {
        title: "Sunʼiy intellekt (AI) va biznes avtomatizatsiyasi",
        tagline: "24/7 AI sotuv va qoʻllab-quvvatlash agentlari, hujjat tahlili hamda ish oqimlarini avtomatlashtirish.",
        answerSummary:
          "AIdesign korxonalar uchun amaliy sunʼiy intellekt agentlari va avtomatizatsiya tizimlarini ishlab chiqadi: oʻzbek, rus va ingliz tillarida 24/7 javob beruvchi Telegram/Instagram/sayt AI maslahatchilari, ichki bilimlar bazasi (RAG), hujjat va qoʻngʻiroqlarni avtomatik tahlil qilish hamda CRM/Odoo bilan toʻgʻridan-toʻgʻri ishlovchi ish oqimlari.",
        timeline: "2–8 hafta",
        engagementModel: "Pilot avtomatizatsiya → Toʻliq joriy etish",
        deliverables: [
          {
            title: "Koʻp tilli AI sotuv va support agentlari",
            description: "Telegram, Instagram va veb-saytda katalog boʻyicha javob beruvchi va lidni CRMʼga kirituvchi agentlar.",
          },
          {
            title: "RAG korporativ bilimlar bazasi",
            description: "Kompaniya reglamentlari, narxlar va texnik hujjatlar asosida aniq manbali javoblar.",
          },
          {
            title: "Jarayonlar avtomatizatsiyasi",
            description: "Hujjatlardan maʼlumot oʻqish, qoʻngʻiroqlarni transkripsiya va sifat nazoratidan oʻtkazish.",
          },
          {
            title: "Xavfsizlik va nazorat qoidalari",
            description: "Gallyutsinatsiyaga qarshi cheklovlar, operatorga oʻtkazish (handoff) va xarajat limiti.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Aniqlik",
            typical: "Umumiy prompt, notoʻgʻri narx toʻqib chiqaradi",
            aidesign: "Jonli katalog/RAG va qatʼiy qoidalar asosida ishlaydi",
          },
          {
            criterion: "Tizimlar bilan aloqa",
            typical: "Faqat chatda matn yozib qoladi",
            aidesign: "CRM/Odooʼda bitim yaratadi, qoldiq tekshiradi, bron qiladi",
          },
          {
            criterion: "Tillar",
            typical: "Oʻzbek tilida zaif muloqot",
            aidesign: "Tabiiy UZ (lotin/kirill), RU va EN muloqot stsenariylari",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Avtomatlashtirish nuqtalarini tanlash",
            detail: "Eng koʻp vaqt va xodim resursini oluvchi takroriy jarayonlarni aniqlaymiz.",
          },
          {
            step: "02",
            title: "Agent arxitekturasi va testlar",
            detail: "Bilimlar bazasi, tool-calling integratsiyalari va real mijoz savollarida sifat testi.",
          },
          {
            step: "03",
            title: "Ishga tushirish va monitoring",
            detail: "Jonli nazorat, sifat baholash va foydalanish xarajatlarini optimallashtirish.",
          },
        ],
        faqs: [
          {
            question: "AI agent oʻzbek tilida mijozlar bilan xatosiz muloqot qila oladimi?",
            answer:
              "Ha. Biz zamonaviy modellar, maxsus glossariy va korxona bilimlar bazasini birlashtirib, oʻzbek, rus va ingliz tillarida aniq va muloyim muloqotni sozlaymiz.",
          },
          {
            question: "AI notoʻgʻri narx yoki vaʼda berib yubormasligi qanday taʼminlanadi?",
            answer:
              "Agent faqat tasdiqlangan baza va jonli APIʼdan maʼlumot oladi, noaniq yoki murakkab savollarda esa suhbatni darhol jonli menejerga oʻtkazadi.",
          },
          {
            question: "Qaysi jarayonlardan boshlash eng tez natija beradi?",
            answer:
              "Odatda 24/7 kiruvchi lidlarni saralash, tez-tez beriladigan savollar, qoʻngʻiroqlarni sifat nazorati va CRM kartalarini avtomatik toʻldirish birinchi oydanoq sezilarli vaqt tejaydi.",
          },
        ],
        bodyParagraphs: [
          "Sunʼiy intellekt biznes uchun moda emas, operatsion tezlik vositasidir: birinchi javob vaqtini soniyalarga tushirish, hujjatlar bilan qoʻlda ishlashni kamaytirish va menejerlarni faqat tayyor mijozlarga yoʻnaltirish.",
          "AIdesign xavfsiz, tekshirilgan va mavjud Odoo, CRM hamda Telegram kanallaringizga chuqur ulangan amaliy AI tizimlarini yaratadi.",
        ],
      },
      ru: {
        title: "ИИ и автоматизация бизнеса",
        tagline: "Практичные AI-агенты 24/7, базы знаний RAG и автоматизация рутинных операций с CRM/ERP.",
        answerSummary:
          "AIdesign внедряет прикладные ИИ-решения и автоматизацию процессов для бизнеса в Андижане, Узбекистане и СНГ: AI-консультанты в Telegram, Instagram и на сайте на трёх языках (UZ/RU/EN), корпоративные RAG-базы знаний, анализ звонков и документов, а также автоматические сценарии с Odoo и CRM.",
        timeline: "2–8 недель",
        engagementModel: "Пилот → Полноценное внедрение",
        deliverables: [
          {
            title: "Многоязычные AI-агенты продаж и поддержки",
            description: "Отвечают клиентам 24/7 в Telegram, Instagram и на сайте, квалифицируют лиды и создают сделки в CRM.",
          },
          {
            title: "Корпоративные RAG-базы знаний",
            description: "Точные ответы по прайсам, регламентам и каталогу с опорой на актуальные документы.",
          },
          {
            title: "Автоматизация бэк-офиса",
            description: "Разбор документов и счетов, расшифровка и аудит качества звонков, синхронизация сервисов.",
          },
          {
            title: "Контроль качества и безопасность",
            description: "Ограничения от галлюцинаций, мгновенная передача живому оператору и контроль стоимости API.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Точность ответов",
            typical: "Общий промпт, бот придумывает цены и условия",
            aidesign: "Опора на живой каталог/RAG и строгие правила эскалации",
          },
          {
            criterion: "Действия в системах",
            typical: "Только переписка без пользы для учёта",
            aidesign: "Проверяет остатки, записывает клиента и создаёт сделку в CRM/Odoo",
          },
          {
            criterion: "Языки",
            typical: "Слабое качество на узбекском",
            aidesign: "Чистая работа на UZ, RU и EN с терминологией отрасли",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Аудит рутинных процессов",
            detail: "Находим участки с максимальной экономией времени и скорости отклика.",
          },
          {
            step: "02",
            title: "Сборка и тестирование",
            detail: "Подключаем RAG, API-инструменты и тестируем агента на реальных диалогах.",
          },
          {
            step: "03",
            title: "Запуск и контроль метрик",
            detail: "Отслеживаем точность, долю эскалаций на операторов и стоимость токенов.",
          },
        ],
        faqs: [
          {
            question: "Справляется ли AI-агент с узбекским и русским языками?",
            answer:
              "Да. Мы настраиваем отраслевой глоссарий и тестируем сценарии на узбекском, русском и английском языках.",
          },
          {
            question: "Как исключить ошибки в ценах и выдуманные обещания?",
            answer:
              "Агент получает цены и наличие через API/RAG и имеет жёсткое правило передавать нестандартные вопросы живому менеджеру.",
          },
          {
            question: "С чего лучше начать автоматизацию?",
            answer:
              "Быстрее всего окупаются круглосуточная квалификация заявок, автоматическое заполнение CRM и контроль качества звонков отдела продаж.",
          },
        ],
        bodyParagraphs: [
          "Прикладной ИИ даёт измеримый эффект там, где раньше терялись часы и клиенты: мгновенный первый ответ в мессенджерах, автоматический разбор документов и прозрачный контроль звонков.",
          "Мы проектируем контролируемые AI-системы с жёсткими защитными правилами, подключённые напрямую к вашей CRM, Odoo ERP и рабочим чатам.",
        ],
      },
      en: {
        title: "AI & Business Automation",
        tagline: "Grounded 24/7 AI agents, RAG knowledge systems & workflow automation wired into CRM/ERP.",
        answerSummary:
          "AIdesign builds production AI agents and workflow automation for companies in Uzbekistan and worldwide — including trilingual (UZ/RU/EN) Telegram, Instagram, and web assistants, grounded RAG knowledge bases, call/document intelligence, and automated bridges directly into Odoo and CRM pipelines.",
        timeline: "2–8 weeks",
        engagementModel: "Focused pilot → Full production rollout",
        deliverables: [
          {
            title: "Multilingual AI Sales & Support Agents",
            description: "Instant 24/7 qualification across Telegram, Instagram, and web with live CRM deal creation.",
          },
          {
            title: "Grounded RAG Knowledge Systems",
            description: "Retrieve verified answers from pricing sheets, SOPs, and technical catalogs.",
          },
          {
            title: "Back-Office Workflow Automation",
            description: "Invoice/document extraction, sales call transcription/QA scoring, and multi-app syncing.",
          },
          {
            title: "Guardrails & Cost Telemetry",
            description: "Strict hallucination boundaries, instant human handoff rules, and token budget limits.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Reliability",
            typical: "Generic prompt that invents policies",
            aidesign: "Grounded API/RAG lookups with strict escalation guardrails",
          },
          {
            criterion: "Operational Impact",
            typical: "Isolated chat widget with no backend action",
            aidesign: "Checks live stock, books calls, and updates CRM/Odoo",
          },
          {
            criterion: "Languages",
            typical: "English-only or awkward translations",
            aidesign: "Native-grade UZ, RU, and EN conversation design",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Workflow Bottleneck Audit",
            detail: "Identify repetitive tasks with the clearest response-time and labor payback.",
          },
          {
            step: "02",
            title: "Agent Build & Eval Suite",
            detail: "Wire RAG, tool-calling connectors, and test against real historical customer queries.",
          },
          {
            step: "03",
            title: "Deployment & Telemetry",
            detail: "Monitor answer accuracy, human handoff rates, and API spend in production.",
          },
        ],
        faqs: [
          {
            question: "Can AI agents handle Uzbek, Russian, and English reliably?",
            answer:
              "Yes. We pair leading multilingual models with domain glossaries and verified company knowledge bases across UZ, RU, and EN.",
          },
          {
            question: "How do you prevent the AI from quoting wrong prices?",
            answer:
              "Pricing and availability are fetched live from approved data sources via tool calls, and edge cases escalate immediately to a human specialist.",
          },
          {
            question: "Which automation delivers the fastest payback?",
            answer:
              "24/7 inbound lead qualification, automated CRM logging, and sales call QA consistently show immediate operational gains.",
          },
        ],
        bodyParagraphs: [
          "Practical AI succeeds when it eliminates real operational friction: cutting lead response times from hours to seconds, extracting structured records from documents, and keeping CRM pipelines clean automatically.",
          "Every AI workflow AIdesign builds is grounded in verified company data, protected by explicit escalation guardrails, and tied directly into your production systems.",
        ],
      },
    },
  },
];
