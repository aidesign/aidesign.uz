import type { ServiceDefinition } from "./services-types";

export const SERVICES_PART_2: ServiceDefinition[] = [
  {
    slug: "brand-strategy-identity",
    code: "07",
    pillar: "design-brand",
    sortOrder: 7,
    techStack: ["Brand Architecture", "Visual Identity", "Typography Systems", "Brandbook", "Figma Tokens"],
    locales: {
      uz: {
        title: "Brend strategiyasi va vizual aydentika",
        tagline: "Bozorda ajralib turadigan pozitsionlash, logotip tizimi va toʻliq brendbuk.",
        answerSummary:
          "AIdesign startaplar va Oʻzbekiston hamda xalqaro kompaniyalar uchun strategiyaga asoslangan brend aydentikasini yaratadi. Ish jarayoni bozor va auditoriya tahlilidan boshlanib, pozitsionlash, nom/shior, logotip tizimi, rang-tipografika qoidalari, qadoq va ijtimoiy tarmoq shablonlari bilan tugallanadi.",
        timeline: "3–7 hafta",
        engagementModel: "Strategiya → Aydentika → Brendbuk",
        deliverables: [
          {
            title: "Brend strategiyasi va pozitsionlash",
            description: "Maqsadli auditoriya, raqobatchilar xaritasi, brend qiymatlari va kommunikatsiya ohangi.",
          },
          {
            title: "Logotip va vizual tizim",
            description: "Asosiy va qisqartirilgan belgi, toʻr (grid), oʻzbek/rus/ingliz tillariga mos shrift juftligi.",
          },
          {
            title: "Raqamli va bosma tashuvchilar",
            description: "Taqdimot, tashrif qogʻozi, SMM tizimi, ofis belgilari va veb-interfeys qoidalari.",
          },
          {
            title: "Toʻliq brendbuk (Brand Guidelines)",
            description: "Har qanday dizayner va marketing jamoasi xatosiz ishlata oladigan aniq qoʻllanma.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Asos",
            typical: "Faqat bitta chiroyli logotip fayli",
            aidesign: "Biznes pozitsionlash + butun aloqa nuqtalari tizimi",
          },
          {
            criterion: "Kirill va lotin uygʻunligi",
            typical: "Rus yoki oʻzbek matnlarida shrift buziladi",
            aidesign: "UZ, RU va EN uchun sinovdan oʻtgan tipografika",
          },
          {
            criterion: "Amaliy qoʻllash",
            typical: "Chiroyli PDF, lekin veb va SMMʼga mos emas",
            aidesign: "Figma komponentlari va veb-dizayn tokenlari bilan birga",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Tadqiqot va strategik vorkshop",
            detail: "Kompaniya maqsadi, xaridor psixologiyasi va bozor boʻshliqlarini aniqlaymiz.",
          },
          {
            step: "02",
            title: "Vizual yoʻnalish va aydentika",
            detail: "Asoslangan kontsepsiya, logotip, rang palitrasi va tipografika tizimini ishlab chiqamiz.",
          },
          {
            step: "03",
            title: "Tashuvchilar va brendbuk",
            detail: "Barcha ishchi fayllar (SVG, PDF, Figma) hamda qoʻllash qoidalarini topshiramiz.",
          },
        ],
        faqs: [
          {
            question: "Faqat logotip buyurtma qilsa boʻladimi yoki toʻliq aydentika kerakmi?",
            answer:
              "Logotip yolgʻiz oʻzi brend yaratmaydi — sayt, reklama, qadoq va ijtimoiy tarmoqlarda yagona koʻrinish boʻlishi uchun kamida rang, shrift va kompozitsiya qoidalarini oʻz ichiga olgan ixcham aydentika paketini tavsiya qilamiz.",
          },
          {
            question: "Rebrending paytida mavjud mijozlar ishonchini yoʻqotmaslik mumkinmi?",
            answer:
              "Ha. Biz evolyutsion yoki bosqichma-bosqich yangilanish strategiyasini tuzib, tanilish elementlarini saqlagan holda brendni zamonaviy darajaga olib chiqamiz.",
          },
          {
            question: "Brendbuk veb-sayt va SMM bilan qanday bogʻlanadi?",
            answer:
              "Barcha rang, shrift va grid qoidalari toʻgʻridan-toʻgʻri Figma dizayn tokenlari koʻrinishida beriladi — veb-sayt va SMM jamoasi darhol yagona tizimda ishlaydi.",
          },
        ],
        bodyParagraphs: [
          "Kuchli mahsulot ham zaif vizual koʻrinish bilan bozorda arzon narxli raqobatchilar qatoriga tushib qoladi. Strategik brending mahsulotning qabul qilinadigan qiymatini oshiradi va marketing xarajatlarini qisqartiradi.",
          "AIdesign har bir dizayn qarorini biznes maqsadiga bogʻlaydi — shuning uchun yaratilgan aydentika veb-saytda, reklama kreativlarida va jismoniy muhitda birdek kuchli ishlaydi.",
        ],
      },
      ru: {
        title: "Бренд-стратегия и визуальная айдентика",
        tagline: "Позиционирование, логотип, типографика и брендбук, которые работают в вебе и рекламе.",
        answerSummary:
          "AIdesign разрабатывает бренд-стратегию и визуальную айдентику для стартапов и компаний Узбекистана, СНГ и международных рынков. Мы начинаем с исследования аудитории и позиционирования, затем создаём логотип, кириллически-латинскую типографику, визуальную систему, носители и готовый брендбук в Figma.",
        timeline: "3–7 недель",
        engagementModel: "Стратегия → Айдентика → Брендбук",
        deliverables: [
          {
            title: "Бренд-стратегия и позиционирование",
            description: "Портреты клиентов, карта конкурентов, смысловые опоры и тон коммуникации.",
          },
          {
            title: "Логотип и визуальный язык",
            description: "Знак, сетка, цветовая система и шрифты с безупречной поддержкой UZ, RU и EN.",
          },
          {
            title: "Носители и digital-шаблоны",
            description: "Презентации, мерч, шаблоны для SMM, рекламных креативов и веб-интерфейса.",
          },
          {
            title: "Брендбук и Figma-библиотека",
            description: "Структурированное руководство и готовые файлы (SVG, PDF, Figma) для всей команды.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Глубина работы",
            typical: "Просто картинка логотипа без контекста",
            aidesign: "Стратегия позиционирования + целостная система носителей",
          },
          {
            criterion: "Типографика",
            typical: "Шрифты «ломаются» на кириллице и узбекском",
            aidesign: "Шрифтовые пары, протестированные на UZ, RU и EN",
          },
          {
            criterion: "Готовность к вебу",
            typical: "Только PDF для печати",
            aidesign: "Токены Figma, готовые к переносу в сайт и SMM",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Исследование и воркшоп",
            detail: "Разбираем бизнес-цели, конкурентное поле и точку отличия бренда.",
          },
          {
            step: "02",
            title: "Визуальная система",
            detail: "Создаём обоснованную концепцию знака, палитры, типографики и графических приёмов.",
          },
          {
            step: "03",
            title: "Носители и гайдлайн",
            detail: "Собираем реальные носители, шаблоны и передаём полный брендбук.",
          },
        ],
        faqs: [
          {
            question: "Делаете ли только логотип или нужна полная айдентика?",
            answer:
              "Один логотип редко решает бизнес-задачу: чтобы бренд выглядел дорого на сайте, в таргете и на упаковке, мы рекомендуем минимум базовую систему с цветами, шрифтами и правилами вёрстки.",
          },
          {
            question: "Как проходит ребрендинг действующей компании?",
            answer:
              "Проводим аудит узнаваемых элементов, сохраняем накопленный капитал бренда и аккуратно переводим визуальный язык на современный уровень.",
          },
          {
            question: "Подходит ли ваш брендбук сразу для сайта и SMM?",
            answer:
              "Да. Все цвета, шрифтовые стили и сетки оформляются в виде готовых токенов и компонентов Figma.",
          },
        ],
        bodyParagraphs: [
          "Сильный продукт со слабой упаковкой вынужден конкурировать только ценой. Выстроенная бренд-система повышает воспринимаемую ценность, доверие и отдачу от каждого вложенного рекламного доллара.",
          "Мы проектируем айдентику с инженерной дисциплиной — так, чтобы она безупречно работала на сайтах, в мобильных приложениях, презентациях и наружных носителях.",
        ],
      },
      en: {
        title: "Brand Strategy & Identity",
        tagline: "Positioning, visual identity & brand guidelines built for digital products and scale.",
        answerSummary:
          "AIdesign crafts strategy-first brand positioning and visual identity systems for startups and established companies across Uzbekistan and international markets. Every engagement links market positioning to logo geometry, Latin/Cyrillic typography, digital design tokens, and a practical Figma brandbook.",
        timeline: "3–7 weeks",
        engagementModel: "Strategy → Identity → Brandbook",
        deliverables: [
          {
            title: "Brand Strategy & Positioning",
            description: "Audience mapping, competitive whitespace, messaging pillars, and voice guidelines.",
          },
          {
            title: "Mark & Visual Identity System",
            description: "Geometric wordmark/monogram, color architecture, and Latin + Cyrillic typography.",
          },
          {
            title: "Digital & Collateral Kits",
            description: "Pitch decks, social templates, ad frames, stationery, and web UI alignment.",
          },
          {
            title: "Figma Brandbook & Source Files",
            description: "Structured guidelines with SVG, PDF, and reusable Figma token libraries.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Foundation",
            typical: "Isolated logo file with no strategy",
            aidesign: "Positioning blueprint + coherent cross-channel system",
          },
          {
            criterion: "Multilingual Type",
            typical: "Broken fallbacks in Uzbek/Russian",
            aidesign: "Verified typography across Latin, Uzbek & Cyrillic",
          },
          {
            criterion: "Engineering Handoff",
            typical: "Print-only static PDF",
            aidesign: "Production Figma tokens ready for web, apps & SMM",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Discovery Workshop",
            detail: "Align on market positioning, ideal customers, and strategic differentiation.",
          },
          {
            step: "02",
            title: "Identity System Craft",
            detail: "Develop mark geometry, color palette, typography, and real-world applications.",
          },
          {
            step: "03",
            title: "Guidelines & Handoff",
            detail: "Package complete guidelines, vector assets, and Figma token kits.",
          },
        ],
        faqs: [
          {
            question: "Can we commission only a logo, or do we need a full identity?",
            answer:
              "A logo alone rarely creates consistency across websites, decks, and ads. We recommend at minimum a lean identity kit defining mark, color, typography, and layout rules.",
          },
          {
            question: "How do you approach rebranding an existing business?",
            answer:
              "We audit brand equity worth preserving and evolve the identity cleanly so loyal buyers still recognize you while new markets see a higher-tier company.",
          },
          {
            question: "Are brand assets ready for immediate web and ad production?",
            answer:
              "Yes. Every system ships with structured Figma tokens and production SVG/PDF assets.",
          },
        ],
        bodyParagraphs: [
          "Even the strongest technical product loses margin when its brand looks fragmented or generic. Clear strategic identity elevates perceived value and amplifies every marketing dollar.",
          "AIdesign connects strategic positioning directly to scalable design tokens so your brand holds together across web, mobile, pitch decks, and campaigns.",
        ],
      },
    },
  },
  {
    slug: "ux-ui-design",
    code: "08",
    pillar: "design-brand",
    sortOrder: 8,
    techStack: ["Figma", "Design Systems", "UX Research", "Interactive Prototypes", "WCAG 2.2 Accessibility"],
    locales: {
      uz: {
        title: "UX/UI va mahsulot dizayni",
        tagline: "Murakkab SaaS, mobil ilova, ERP va yuqori konversiyali veb-interfeyslar dizayni.",
        answerSummary:
          "AIdesign veb-saytlar, SaaS platformalar, mobil ilovalar va ichki ERP panellari uchun tadqiqotga asoslangan UX/UI dizayn tizimlarini yaratadi. Har bir ekran foydalanuvchi oqimi, mobil qulaylik, WCAG foydalanuvchanlik qoidalari va dasturchilar uchun aniq Figma spetsifikatsiyasi bilan topshiriladi.",
        timeline: "3–8 hafta",
        engagementModel: "Loyiha paketi yoki mahsulot dizayn sprinti",
        deliverables: [
          {
            title: "UX tadqiqot va axborot arxitekturasi",
            description: "Foydalanuvchi yoʻli (User Flow), wireframe va konversiya toʻsiqlarini bartaraf etish.",
          },
          {
            title: "Yuqori aniqlikdagi UI va interaktiv prototip",
            description: "Desktop, planshet va mobil holatlar, boʻsh va xatolik ekranlari (edge states).",
          },
          {
            title: "Masshtablanuvchi Figma dizayn tizimi",
            description: "Auto-layout komponentlar, oʻzgaruvchilar (variables), holatlar va tipografika shkalasi.",
          },
          {
            title: "Dasturchilar uchun aniq handoff",
            description: "Breakpointlar, interaktiv holatlar, animatsiya spetsifikatsiyasi va dizayn nazorati.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Ekran holatlari",
            typical: "Faqat ideal desktop maket",
            aidesign: "Desktop + mobil + loading, empty, error va accessibility holatlari",
          },
          {
            criterion: "Dasturlashga tayyorlik",
            typical: "Tartibsiz qatlamlar, kodlash qiyin",
            aidesign: "Tokenlashtirilgan Figma komponentlari, Tailwind/CSS ga tayyor",
          },
          {
            criterion: "Biznes natija",
            typical: "Faqat vizual bezak",
            aidesign: "Aniq konversiya oqimi va xodimlar tezligini oshiruvchi UX",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "UX audit va oqimlar",
            detail: "Foydalanuvchi maqsadlarini va eng qisqa harakat yoʻlini xaritalaymiz.",
          },
          {
            step: "02",
            title: "UI tizim va prototiplash",
            detail: "Asosiy ekranlarni ishlab chiqib, interaktiv prototipda tekshiramiz.",
          },
          {
            step: "03",
            title: "Komponent kutubxonasi va handoff",
            detail: "Toʻliq dizayn tizimini yigʻib, dasturchilar jamoasiga topshiramiz.",
          },
        ],
        faqs: [
          {
            question: "Mavjud mahsulot yoki saytimizni UX audit va redizayn qilasizmi?",
            answer:
              "Ha. Joriy interfeys va analitikadagi muammoli nuqtalarni aniqlab, konversiya va foydalanish qulayligini oshiruvchi bosqichma-bosqich redizayn taklif qilamiz.",
          },
          {
            question: "Oʻz dasturchilarimiz bor — faqat Figma UX/UI topshira olasizmi?",
            answer:
              "Albatta. Dasturchilaringiz tez va xatosiz kodlashi uchun toza tokenlar, barcha holatlar va dizayn nazorati (design QA) bilan topshiramiz.",
          },
          {
            question: "Murakkab ERP yoki B2B panellar dizaynini ham qilasizmi?",
            answer:
              "Ha. Katta jadvallar, filtrlar, rollar va koʻp bosqichli formalarni sodda va xatosiz boshqariladigan interfeysga aylantiramiz.",
          },
        ],
        bodyParagraphs: [
          "Yaxshi UX/UI chiroyli rasmlar toʻplami emas — u xaridorning qaror qabul qilishini tezlashtiradigan va xodimlarning kundalik xatolarini kamaytiradigan muhandislik tizimidir.",
          "Biz har bir interfeysni haqiqiy kontent, koʻp tilli uzunliklar (oʻzbek, rus, ingliz) va mobil ekran cheklovlari asosida loyihalaymiz.",
        ],
      },
      ru: {
        title: "UX/UI и продуктовый дизайн",
        tagline: "Дизайн-системы в Figma, интерфейсы SaaS, мобильных приложений и конверсионных сайтов.",
        answerSummary:
          "AIdesign проектирует UX/UI и масштабируемые дизайн-системы для веб-сайтов, SaaS, мобильных приложений и корпоративных ERP-панелей. Мы прорабатываем пользовательские сценарии, все состояния экранов, доступность WCAG 2.2 и чистую передачу в разработку с переменными и токенами Figma.",
        timeline: "3–8 недель",
        engagementModel: "Проектный пакет или дизайн-спринт",
        deliverables: [
          {
            title: "UX-архитектура и сценарии",
            description: "Карты пользовательских путей, прототипы и устранение барьеров конверсии.",
          },
          {
            title: "UI-дизайн и интерактивные прототипы",
            description: "Адаптив под десктоп и мобильные, включая пустые состояния, загрузки и ошибки.",
          },
          {
            title: "Дизайн-система в Figma",
            description: "Компоненты Auto-layout, переменные цветов и отступов, шкала типографики.",
          },
          {
            title: "Передача в разработку и Design QA",
            description: "Спецификации брейкпоинтов, микро-интеракций и авторский надзор при вёрстке.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Проработка состояний",
            typical: "Только «идеальный» десктоп-макет",
            aidesign: "Десктоп, мобайл, ошибки, пустые состояния и фокус-стили",
          },
          {
            criterion: "Удобство для разработчиков",
            typical: "Хаотичные слои без компонентов",
            aidesign: "Токены Figma, напрямую переносимые в Tailwind/CSS",
          },
          {
            criterion: "Влияние на метрики",
            typical: "Декор ради красоты",
            aidesign: "Ясная иерархия, рост конверсии и скорости работы команды",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "UX-аудит и потоки",
            detail: "Фиксируем задачи пользователей и убираем лишние шаги в воронке.",
          },
          {
            step: "02",
            title: "Дизайн-система и экраны",
            detail: "Создаём ключевые экраны и тестируем кликабельный прототип.",
          },
          {
            step: "03",
            title: "Передача и надзор",
            detail: "Упаковываем библиотеку компонентов и проверяем реализацию на этапе разработки.",
          },
        ],
        faqs: [
          {
            question: "Проводите ли UX-аудит и редизайн действующего продукта?",
            answer:
              "Да. Анализируем текущие точки отказа, строим обновлённую архитектуру и поэтапно улучшаем ключевые экраны.",
          },
          {
            question: "Можно ли заказать только UX/UI для нашей внутренней команды разработки?",
            answer:
              "Да. Передаём структурированный Figma-файл с переменными, спецификациями и проводим Design QA перед релизом.",
          },
          {
            question: "Работаете ли со сложными B2B-дашбордами и ERP-интерфейсами?",
            answer:
              "Да. Проектируем плотные таблицы, фильтры, формы и ролевые интерфейсы, понятные сотрудникам с первого дня.",
          },
        ],
        bodyParagraphs: [
          "Сильный UX/UI решает две задачи одновременно: сокращает путь клиента к заявке и снижает количество ошибок персонала в сложных рабочих интерфейсах.",
          "Мы проектируем интерфейсы на реальных данных и проверяем длину строк на узбекском, русском и английском языках, чтобы вёрстка оставалась ровной на любом экране.",
        ],
      },
      en: {
        title: "UX/UI & Product Design",
        tagline: "Research-backed interfaces, Figma design systems & conversion-focused product UX.",
        answerSummary:
          "AIdesign designs responsive UX/UI interfaces and scalable Figma design systems for websites, SaaS products, mobile apps, and internal ERP dashboards. Every system covers full edge states, multilingual text expansion (UZ/RU/EN), WCAG 2.2 accessibility, and clean token-based developer handoff.",
        timeline: "3–8 weeks",
        engagementModel: "Fixed scope or embedded product sprint",
        deliverables: [
          {
            title: "UX Flows & Information Architecture",
            description: "Task analysis, wireframes, and friction removal across core buyer and operator journeys.",
          },
          {
            title: "High-Fidelity UI & Prototypes",
            description: "Desktop and mobile screens covering loading, empty, validation, and error states.",
          },
          {
            title: "Tokenized Figma Design System",
            description: "Auto-layout components, semantic color/spacing variables, and disciplined type scales.",
          },
          {
            title: "Developer Handoff & Design QA",
            description: "Clear responsive specs, interaction states, and pre-launch implementation review.",
          },
        ],
        comparisonRows: [
          {
            criterion: "State Coverage",
            typical: "Happy-path desktop mockups only",
            aidesign: "Full responsive + empty, error, focus & reduced-motion states",
          },
          {
            criterion: "Engineering Fit",
            typical: "Unstructured layers hard to code",
            aidesign: "Semantic Figma tokens mapped cleanly to CSS/Tailwind",
          },
          {
            criterion: "Business Focus",
            typical: "Decorative aesthetics",
            aidesign: "Measurable clarity, speed, and conversion lift",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "UX Audit & Architecture",
            detail: "Map user goals, conversion bottlenecks, and screen hierarchy.",
          },
          {
            step: "02",
            title: "Visual System & Prototype",
            detail: "Design anchor screens and validate navigation via clickable prototypes.",
          },
          {
            step: "03",
            title: "Component Kit & QA",
            detail: "Deliver production Figma libraries and verify implementation fidelity.",
          },
        ],
        faqs: [
          {
            question: "Can you audit and redesign our existing product or website?",
            answer:
              "Yes. We pinpoint friction across your current flows and deliver a phased redesign aligned with engineering capacity.",
          },
          {
            question: "Do you work alongside our in-house developers?",
            answer:
              "Yes. We hand off clean tokenized Figma systems and stay involved through Design QA.",
          },
          {
            question: "Do you design complex B2B tables and ERP interfaces?",
            answer:
              "Yes. We specialize in making dense operational data, multi-step forms, and dashboards fast and unambiguous.",
          },
        ],
        bodyParagraphs: [
          "Effective UX/UI removes cognitive friction — guiding customers smoothly to conversion and helping operational teams complete dense workflows without mistakes.",
          "We design with real copy across Uzbek, Russian, and English from the first draft so layouts never break in production.",
        ],
      },
    },
  },
  {
    slug: "seo-geo-aeo",
    code: "09",
    pillar: "growth-search",
    sortOrder: 9,
    techStack: ["Technical SEO", "JSON-LD @graph", "GEO / AEO", "llms.txt", "Google Search Console", "Yandex Webmaster & Bing"],
    locales: {
      uz: {
        title: "SEO, GEO va AEO optimizatsiya",
        tagline: "Google, Yandex, Bing hamda ChatGPT, Perplexity, Gemini va AI Overviews javoblarida yetakchilik.",
        answerSummary:
          "AIdesign anʼanaviy SEOʼni zamonaviy GEO (Generative Engine Optimization) va AEO (Answer Engine Optimization) arxitekturasi bilan birlashtiradi. Biz texnik SEO, server HTML, koʻp tilli hreflang, toʻliq JSON-LD entity grafi, llms.txt va aniq javob-kontent orqali kompaniyangizni Google, Yandex va AI assistentlarda manba sifatida chiqaramiz.",
        timeline: "Birinchi natijalar 4–12 haftada · Doimiy oʻsish",
        engagementModel: "Texnik audit + 3–6 oylik oʻsish dasturi",
        deliverables: [
          {
            title: "Texnik SEO va indeksatsiya arxitekturasi",
            description: "Crawl budget, Core Web Vitals, canonical, UZ/RU/EN hreflang, XML sitemap, Google, Yandex va Bing ulanish.",
          },
          {
            title: "GEO & AEO — AI qidiruv tizimlariga tayyorlash",
            description: "ChatGPT (OAI-SearchBot), Perplexity, Claude va Google AI Overviews uchun iqtibosga tayyor kontent tuzilmasi.",
          },
          {
            title: "JSON-LD @graph va Local SEO (Andijon / Oʻzbekiston)",
            description: "Organization, LocalBusiness, Service, FAQPage, Article sxemalari hamda Google Business va Yandex Maps NAP uygʻunligi.",
          },
          {
            title: "Agent-oʻqiladigan fayllar va kontent klasterlari",
            description: "/llms.txt, /llms-full.txt, /services.md, taqqoslash jadvallari va oylik AI koʻrinish hisoboti.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Qamrov",
            typical: "Faqat eski kalit soʻz toʻldirish (keyword stuffing)",
            aidesign: "Google + Yandex + Bing + ChatGPT + Perplexity + Gemini",
          },
          {
            criterion: "Strukturali maʼlumot",
            typical: "Yoʻq yoki plagin orqali uzuq-yuluq teglar",
            aidesign: "Server tomonida bogʻlangan toʻliq JSON-LD @graph",
          },
          {
            criterion: "AI iqtiboslari",
            typical: "AI assistentlar kompaniyani umuman bilmaydi",
            aidesign: "Extractable javob bloklari, llms.txt va uchinchi tomon konsensusi",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "SEO + AI Visibility auditi",
            detail: "Texnik xatolar, indeks holati (Google/Yandex/Bing) va ChatGPT/Perplexity javoblarini oʻlchaymiz.",
          },
          {
            step: "02",
            title: "Texnik poydevor va Schema/GEO",
            detail: "Hreflang, Core Web Vitals, JSON-LD @graph, robots.txt va llms.txt arxitekturasini joriy etamiz.",
          },
          {
            step: "03",
            title: "Klaster kontent va oylik monitoring",
            detail: "Ekspert sahifalar, FAQ/taqqoslash bloklari hamda qidiruv + AI iqtibos dinamikasini oshiramiz.",
          },
        ],
        faqs: [
          {
            question: "Nega bugun oddiy SEO yetarli emas, GEO va AEO kerak?",
            answer:
              "Xaridorlarning katta qismi endi toʻgʻridan-toʻgʻri ChatGPT, Perplexity yoki Google AI Overviewsʼdan tavsiya soʻraydi. GEO va AEO saytingizni aynan shu tizimlar oʻqib, ishonchli manba sifatida iqtibos qilishi uchun tuzadi.",
          },
          {
            question: "Oʻzbekiston bozori uchun Yandex va Bing indeksatsiyasi ham muhimmi?",
            answer:
              "Juda muhim. Yandex Oʻzbekiston va MDHda yuqori ulushga ega, Bing indeksi esa ChatGPT Search va Copilot qidiruvi uchun asosiy manbalardan biri hisoblanadi.",
          },
          {
            question: "SEO/GEO/AEO natijasini qanday oʻlchaysiz?",
            answer:
              "Google Search Console (jumladan AI impressions), Yandex Webmaster, Bing Webmaster Tools, maqsadli promptlar boʻyicha AI iqtibos ulushi va CRMʼga tushgan organik lidlar orqali.",
          },
        ],
        bodyParagraphs: [
          "Qidiruv bozori tubdan oʻzgardi: anʼanaviy 10 ta koʻk havola yonida Google AI Overviews, ChatGPT Search, Perplexity va Gemini javoblari asosiy qaror nuqtasiga aylandi.",
          "AIdesign muhandislik darajasidagi SEO/GEO/AEO tizimini quradi — odamlar uchun foydali va aniq kontent, qidiruv botlari va AI agentlar uchun esa mukammal semantik HTML, JSON-LD @graph va mashina-oʻqiladigan fayllar.",
        ],
      },
      ru: {
        title: "SEO, GEO и AEO продвижение",
        tagline: "Видимость в Google, Яндекс, Bing и цитирование в ChatGPT, Perplexity, Gemini и AI Overviews.",
        answerSummary:
          "AIdesign объединяет техническое SEO с архитектурой GEO (Generative Engine Optimization) и AEO (Answer Engine Optimization) для компаний Андижана, Узбекистана и международных рынков. Мы настраиваем серверный HTML, мультиязычный hreflang, граф JSON-LD, llms.txt и извлекаемый экспертный контент, чтобы вас ранжировали поисковики и цитировали ИИ-ассистенты.",
        timeline: "Первые сдвиги за 4–12 недель · Системный рост",
        engagementModel: "Технический аудит + 3–6 мес. сопровождения",
        deliverables: [
          {
            title: "Техническое SEO и мультиязычность",
            description: "Core Web Vitals, canonical, взаимный hreflang UZ/RU/EN, XML-карты, Google, Яндекс и Bing.",
          },
          {
            title: "GEO и AEO под AI-поисковики",
            description: "Структура контента и открытый доступ для OAI-SearchBot, PerplexityBot, Claude-SearchBot и Google AI.",
          },
          {
            title: "JSON-LD @graph и Local SEO",
            description: "Связанные сущности Organization, LocalBusiness, Service, FAQPage, Article и единый NAP в картах.",
          },
          {
            title: "Файлы для ИИ-агентов и контент-кластеры",
            description: "/llms.txt, /llms-full.txt, /services.md, таблицы сравнения и ежемесячный замер AI-цитируемости.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Охват каналов",
            typical: "Переспам ключами под устаревший SEO",
            aidesign: "Google + Яндекс + Bing + ChatGPT + Perplexity + Gemini",
          },
          {
            criterion: "Структурированные данные",
            typical: "Отсутствуют или сломаны плагином",
            aidesign: "Единый серверный JSON-LD @graph без ошибок",
          },
          {
            criterion: "Цитирование в ИИ",
            typical: "Нейросети не видят и не рекомендуют бренд",
            aidesign: "Прямые блоки ответов, llms.txt и консенсус сущностей",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Аудит SEO и AI-видимости",
            detail: "Проверяем индексацию в Google, Яндексе, Bing и тестируем коммерческие промпты в ChatGPT и Perplexity.",
          },
          {
            step: "02",
            title: "Технический фундамент и GEO",
            detail: "Внедряем JSON-LD @graph, hreflang, быстрый SSR, robots.txt и /llms.txt.",
          },
          {
            step: "03",
            title: "Топические кластеры и замер",
            detail: "Выпускаем экспертные посадочные и гайды, отслеживаем позиции, AI-цитирования и лиды.",
          },
        ],
        faqs: [
          {
            question: "Зачем добавлять GEO и AEO к классическому SEO?",
            answer:
              "Всё больше клиентов просят ChatGPT, Perplexity или Google AI подобрать подрядчика. GEO и AEO делают ваши факты, услуги и экспертизу напрямую извлекаемыми для AI-ответов, одновременно усиливая классическое SEO.",
          },
          {
            question: "Почему вы отдельно проверяете Яндекс и Bing?",
            answer:
              "Яндекс критичен для Узбекистана и СНГ, а индекс Bing напрямую питает поиск в ChatGPT и Copilot — без попадания туда сайт теряет AI-трафик.",
          },
          {
            question: "Как измеряется результат работы?",
            answer:
              "По данным Google Search Console (включая AI-показы), Яндекс Вебмастера, Bing Webmaster Tools, доле цитирования по ключевым промптам и органическим заявкам в CRM.",
          },
        ],
        bodyParagraphs: [
          "Классическое SEO выводит сайт в выдачу, а GEO и AEO выводят компанию в сами ответы нейросетей, откуда клиенты всё чаще формируют шорт-лист подрядчиков.",
          "Мы не пишем «тексты для роботов»: мы строим инженерно чистые сайты с экспертным контентом, проверяемыми фактами, связанной разметкой Schema.org и открытым слоем для ИИ-агентов.",
        ],
      },
      en: {
        title: "SEO, GEO & AEO Optimization",
        tagline: "Rank across Google, Yandex & Bing and earn citations in ChatGPT, Perplexity & AI Overviews.",
        answerSummary:
          "AIdesign combines rigorous technical SEO with Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO). Through server-rendered semantic HTML, reciprocal UZ/RU/EN hreflang, unified JSON-LD entity graphs, /llms.txt discovery files, and extractable answer-first pages, we help businesses rank in classic search and get cited in AI answers.",
        timeline: "Early momentum in 4–12 weeks · Compounding growth",
        engagementModel: "Technical audit + 3–6 month growth program",
        deliverables: [
          {
            title: "Technical SEO & Multilingual Crawlability",
            description: "Core Web Vitals, clean canonicals, reciprocal hreflang, XML sitemaps across Google, Yandex & Bing.",
          },
          {
            title: "GEO & AEO Citation Architecture",
            description: "Extractable answer blocks, comparison tables, and bot-friendly access for OAI-SearchBot, Perplexity & Claude.",
          },
          {
            title: "Unified JSON-LD @graph & Local SEO",
            description: "Linked Organization, LocalBusiness, Service, FAQPage, and Article schema plus regional NAP consistency.",
          },
          {
            title: "Agent-Readable Discovery & Tracking",
            description: "/llms.txt, /llms-full.txt, /services.md, topical authority clusters, and recurring AI prompt audits.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Discovery Surface",
            typical: "Outdated keyword-stuffed blog posts",
            aidesign: "Google + Yandex + Bing + ChatGPT + Perplexity + Gemini",
          },
          {
            criterion: "Structured Data",
            typical: "Missing or fragile client-injected tags",
            aidesign: "Deterministic SSR JSON-LD @graph across every route",
          },
          {
            criterion: "AI Readiness",
            typical: "Invisible to AI assistants & buying agents",
            aidesign: "Answer-first structure, llms.txt & entity consensus",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Search & AI Visibility Baseline",
            detail: "Audit Google, Yandex, and Bing indexation plus multi-run prompt checks across AI engines.",
          },
          {
            step: "02",
            title: "Technical & Entity Foundation",
            detail: "Ship clean SSR markup, hreflang, JSON-LD @graph, robots.txt policy, and machine-readable files.",
          },
          {
            step: "03",
            title: "Topical Authority & Measurement",
            detail: "Publish high-intent service clusters and guides while tracking impressions, citations, and pipeline.",
          },
        ],
        faqs: [
          {
            question: "Why combine GEO and AEO with traditional SEO?",
            answer:
              "Traditional SEO earns rankings; GEO and AEO make your pages easy for ChatGPT, Perplexity, Gemini, and AI Overviews to parse, trust, and cite — without violating Google's people-first standards.",
          },
          {
            question: "Why do you optimize for Yandex and Bing alongside Google?",
            answer:
              "Yandex captures major regional share across Uzbekistan and CIS, while Bing's index feeds ChatGPT Search and Copilot retrieval.",
          },
          {
            question: "How do you measure SEO/GEO/AEO impact?",
            answer:
              "We track Search Console (including AI surfaces), Yandex & Bing Webmaster data, repeated prompt citation rates, and attributed CRM leads.",
          },
        ],
        bodyParagraphs: [
          "Search is no longer one blue-link list. Buyers now evaluate vendors across Google Search, Yandex, Google AI Overviews, ChatGPT Search, and Perplexity before ever visiting a website.",
          "AIdesign builds clean, people-first technical foundations that satisfy traditional ranking systems while giving generative engines unambiguous entity facts and machine-readable discovery endpoints.",
        ],
      },
    },
  },
  {
    slug: "chatgpt-ads",
    code: "10",
    pillar: "growth-search",
    sortOrder: 10,
    techStack: ["ChatGPT Ads", "Conversational Intent Mapping", "Landing Architecture", "Server-Side Attribution", "CRM Conversion Sync"],
    locales: {
      uz: {
        title: "ChatGPT Ads reklamasi",
        tagline: "AI suhbatlarida qaror qabul qilayotgan yuqori niyatli xaridorlarni jalb qilish.",
        answerSummary:
          "AIdesign biznesingizni ChatGPT Ads ekotizimiga strategik tayyorlaydi va kampaniyalarni boshqaradi: xaridorlarning konversatsion soʻrovlarini xaritalash, reklama kreativlari va aniq mos landing sahifalarni qurish, server tomonida konversiya kuzatuvi hamda CRMʼgacha natijani oʻlchash.",
        timeline: "1–3 haftada ishga tushirish · Oylik optimizatsiya",
        engagementModel: "Sozlash + oylik performance boshqaruv",
        deliverables: [
          {
            title: "Konversatsion niyat (Prompt Intent) tadqiqoti",
            description: "Mijozlar AIʼdan mahsulot va pudratchi izlaganda beradigan yuqori tijorat savollarini klasterlash.",
          },
          {
            title: "Reklama xabarlari va AI-mos landing sahifalar",
            description: "Foydalanuvchi savoliga darhol mos tushuvchi, aniq fakt va tez harakatga ega sahifalar.",
          },
          {
            title: "Kuzatuv, UTM va CRM atributsiyasi",
            description: "Har bir bosish va murojaatni CRM bitimigacha kuzatish hamda ROI tahlili.",
          },
          {
            title: "GEO + ChatGPT Ads sinergiyasi",
            description: "Organik AI iqtiboslari va pullik joylashuvni birgalikda boshqarish strategiyasi.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Moslashuv",
            typical: "Eski banner matnini yangi kanalga koʻchirish",
            aidesign: "Suhbat kontekstiga mos foydali va aniq takliflar",
          },
          {
            criterion: "Landing sahifa",
            typical: "Umumiy bosh sahifaga yoʻnaltirish",
            aidesign: "Savol niyatiga mos maxsus tezkor sahifa + brif",
          },
          {
            criterion: "Oʻlchov",
            typical: "Faqat kliklar soniga qarash",
            aidesign: "CRMʼdagi sifatli lid va savdo qiymati boʻyicha optimizatsiya",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "AI niyatlar va auditoriya tahlili",
            detail: "Tijorat promptlari, bozor hududlari va raqobat muhitini baholaymiz.",
          },
          {
            step: "02",
            title: "Landing, kuzatuv va kampaniya sozlash",
            detail: "Maxsus qoʻnish sahifalari, konversiya eventlari va reklama guruhlarini tayyorlaymiz.",
          },
          {
            step: "03",
            title: "Test, A/B sinov va masshtablash",
            detail: "Kreativlar va byudjet taqsimotini real lid narxi asosida har hafta optimallashtiramiz.",
          },
        ],
        faqs: [
          {
            question: "ChatGPT Ads qaysi turdagi bizneslar uchun eng samarali?",
            answer:
              "B2B xizmatlar, IT/SaaS, koʻchmas mulk, taʼlim, tibbiyot va xaridor sotib olishdan oldin variantlarni solishtiradigan barcha sohalar uchun yuqori niyatli kanal hisoblanadi.",
          },
          {
            question: "Mintaqaviy cheklovlar boʻlsa ChatGPT Adsʼga qanday tayyorlanish kerak?",
            answer:
              "Xalqaro (BAA, AQSh, Yevropa) auditoriyaga darhol kampaniya yoʻlga qoʻyamiz, mahalliy bozorlar uchun esa GEO/AEO + landing + atributsiya infratuzilmasini oldindan tayyorlab, kanal ochilishi bilan birinchi toʻlqinda kiramiz.",
          },
          {
            question: "ChatGPT Ads Google Adsʼni almashtiradimi?",
            answer:
              "Yoʻq, ular bir-birini toʻldiradi: Google Ads toʻgʻridan-toʻgʻri qidiruv talabini ushlaydi, ChatGPT Ads esa qaror shakllanayotgan suhbat bosqichida brendingizni birinchi oʻringa olib chiqadi.",
          },
        ],
        bodyParagraphs: [
          "AI assistentlar ichidagi reklama raqamli marketingning eng tez rivojlanayotgan yuqori niyatli kanali boʻlib, foydalanuvchi muammoni hal qilishga tayyor paytda paydo boʻladi.",
          "AIdesign ChatGPT Ads kampaniyalarini GEO/AEO kontenti, tezkor qoʻnish sahifalari va aniq CRM atributsiyasi bilan birlashtirib, byudjetni behuda sarflamasdan sifatli murojaatlar oqimini yaratadi.",
        ],
      },
      ru: {
        title: "Реклама в ChatGPT Ads",
        tagline: "Привлечение горячего спроса внутри AI-диалогов с точной атрибуцией до CRM.",
        answerSummary:
          "AIdesign проектирует и ведёт рекламные кампании в ChatGPT Ads для B2B, SaaS и сервисных компаний: картируем коммерческие промпты и сценарии выбора, готовим релевантные посадочные страницы, подключаем серверную атрибуцию и оптимизируем бюджет по реальным лидам в CRM.",
        timeline: "Запуск за 1–3 недели · Ежемесячное ведение",
        engagementModel: "Настройка + performance-сопровождение",
        deliverables: [
          {
            title: "Карта коммерческих AI-интентов",
            description: "Кластеризация вопросов, с которыми клиенты приходят в ChatGPT на этапе выбора подрядчика или продукта.",
          },
          {
            title: "Креативы и целевые посадочные",
            description: "Релевантные сообщения и быстрые страницы с прямым ответом на запрос и формой захвата.",
          },
          {
            title: "Сквозная атрибуция до CRM",
            description: "Разметка UTM, серверные события и связка рекламных кликов с закрытыми сделками.",
          },
          {
            title: "Связка ChatGPT Ads + GEO/AEO",
            description: "Объединяем платные размещения с органическим цитированием бренда в AI-ответах.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Подача оффера",
            typical: "Копирование шаблонных баннеров из соцсетей",
            aidesign: "Точные контекстные офферы под диалоговый запрос",
          },
          {
            criterion: "Посадочная страница",
            typical: "Трафик ведётся на общую главную страницу",
            aidesign: "Специализированный лендинг под интент с быстрым брифом",
          },
          {
            criterion: "Оптимизация",
            typical: "Отчёт по показам и кликам",
            aidesign: "Оптимизация по цене квалифицированного лида в CRM",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Анализ интентов и географии",
            detail: "Определяем целевые рынки, коммерческие сценарии и доступность форматов.",
          },
          {
            step: "02",
            title: "Сборка посадочных и трекинга",
            detail: "Готовим быстрые лендинги, события конверсий и структуру кампаний.",
          },
          {
            step: "03",
            title: "Тестирование и масштабирование",
            detail: "Еженедельно тестируем офферы и перераспределяем бюджет на лучшие связки.",
          },
        ],
        faqs: [
          {
            question: "Каким бизнесам лучше всего подходит ChatGPT Ads?",
            answer:
              "B2B-услугам, IT и SaaS, недвижимости, медицине, образованию и сложным продуктам, где клиент изучает и сравнивает варианты перед покупкой.",
          },
          {
            question: "Можно ли запускать ChatGPT Ads на международные рынки из Узбекистана?",
            answer:
              "Да. Мы выстраиваем кампании на доступные международные рынки (ОАЭ, США, Европа) и одновременно готовим GEO/AEO-базу и трекинг под расширение локальных регионов.",
          },
          {
            question: "Заменяет ли ChatGPT Ads контекстную рекламу Google Ads?",
            answer:
              "Нет, они усиливают друг друга: Google Ads перехватывает прямой поисковый запрос, а ChatGPT Ads — момент исследования и формирования шорт-листа.",
          },
        ],
        bodyParagraphs: [
          "Реклама внутри AI-диалогов ловит пользователя в самый ценный момент — когда он формулирует задачу и просит систему порекомендовать решение.",
          "Мы связываем ChatGPT Ads с органическим GEO/AEO и сквозной CRM-аналитикой, чтобы вы входили в новый канал осознанно и с измеримой экономикой.",
        ],
      },
      en: {
        title: "ChatGPT Ads",
        tagline: "Capture high-intent conversational demand inside AI discovery with end-to-end CRM attribution.",
        answerSummary:
          "AIdesign architects and manages ChatGPT Ads campaigns alongside GEO/AEO foundations for B2B, SaaS, real estate, and growth-focused brands. We map commercial conversational intents, build fast intent-matched landing experiences, wire server-side attribution, and optimize spend against qualified CRM pipeline.",
        timeline: "1–3 week launch · Monthly optimization",
        engagementModel: "Setup + performance management retainer",
        deliverables: [
          {
            title: "Conversational Intent Mapping",
            description: "Cluster high-intent buying prompts across research, comparison, and vendor-selection stages.",
          },
          {
            title: "Context-Matched Messaging & Landers",
            description: "Clear, factual ad positioning paired with fast landing pages that directly answer the prompt.",
          },
          {
            title: "Attribution & CRM Pipeline Sync",
            description: "Strict UTM governance, server-side events, and revenue tracking inside your CRM.",
          },
          {
            title: "Paid + Organic GEO Synergy",
            description: "Coordinate ChatGPT Ads with /llms.txt and GEO authority so paid and organic reinforce each other.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Creative Fit",
            typical: "Recycled social ad slogans",
            aidesign: "Direct, factual offers aligned to conversational prompts",
          },
          {
            criterion: "Destination UX",
            typical: "Dumping clicks onto a generic homepage",
            aidesign: "Fast, intent-matched landing pages with clean brief capture",
          },
          {
            criterion: "Optimization",
            typical: "Vanity clicks and impressions",
            aidesign: "Qualified lead cost & closed-pipeline attribution",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Intent & Market Readiness",
            detail: "Audit regional availability, buyer prompts, and competitive positioning.",
          },
          {
            step: "02",
            title: "Landing & Tracking Setup",
            detail: "Deploy fast conversion pages, event telemetry, and clean campaign architecture.",
          },
          {
            step: "03",
            title: "Iteration & Scale",
            detail: "Test messaging weekly and reallocate spend toward verified CRM conversions.",
          },
        ],
        faqs: [
          {
            question: "Which industries benefit most from ChatGPT Ads?",
            answer:
              "B2B services, SaaS, real estate, healthcare, education, and considered purchases where buyers ask AI assistants to compare vendors.",
          },
          {
            question: "How do you handle regional rollout availability?",
            answer:
              "We launch immediately across supported international markets (US, UAE, Europe) while building GEO/AEO + attribution readiness so local markets activate cleanly as inventory expands.",
          },
          {
            question: "Does ChatGPT Ads replace Google Ads?",
            answer:
              "No — they complement each other. Google Ads captures explicit search queries while ChatGPT Ads captures conversational vendor shortlisting.",
          },
        ],
        bodyParagraphs: [
          "Advertising inside conversational AI reaches buyers while they are actively framing requirements and building vendor shortlists.",
          "AIdesign combines ChatGPT Ads execution with fast landing pages, GEO/AEO authority, and strict CRM attribution so every campaign is judged by real pipeline.",
        ],
      },
    },
  },
  {
    slug: "google-ads",
    code: "11",
    pillar: "growth-search",
    sortOrder: 11,
    techStack: ["Google Search Ads", "Performance Max", "YouTube Ads", "GA4 & Tag Manager", "Enhanced Conversions", "CRM Offline Conversions"],
    locales: {
      uz: {
        title: "Google Ads kontekst reklamasi",
        tagline: "Aniq qidiruv talabini tutuvchi Search, Performance Max va YouTube reklama tizimlari.",
        answerSummary:
          "AIdesign Andijon, Oʻzbekiston va xalqaro bozorlar uchun yuqori rentabelli Google Ads kampaniyalarini (Search, Performance Max, Remarketing, YouTube) quradi va boshqaradi. Biz chuqur semantik yadro, minus-soʻzlar filtri, GA4 / server konversiyalari va CRM oflayn konversiya uzatish orqali har bir reklama dollarini nazorat qilamiz.",
        timeline: "5–10 kunda ishga tushirish · Oylik boshqaruv",
        engagementModel: "Audit/sozlash + oylik optimizatsiya",
        deliverables: [
          {
            title: "Semantik arxitektura va minus-soʻzlar",
            description: "Oʻzbek, rus va ingliz tillarida toza tijorat kalit soʻzlar hamda keraksiz trafikni bloklash.",
          },
          {
            title: "Search, PMax, Remarketing va YouTube",
            description: "Har bir xizmat va hudud (Andijon, Toshkent, Oʻzbekiston, eksport) boʻyicha alohida segmentatsiya.",
          },
          {
            title: "GA4, GTM va CRM oflayn konversiyalar",
            description: "Qoʻngʻiroq, Telegram bosish va real sotuvlarni Google algoritmiga qayta uzatish.",
          },
          {
            title: "Shaffof haftalik va oylik hisobot",
            description: "CPL, CPA, qidiruv soʻrovlari tozaligi va landing konversiyasi boʻyicha aniq raqamlar.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Trafik tozaligi",
            typical: "Keng moslikda behuda kliklarga byudjet kuyadi",
            aidesign: "Qatʼiy minus-soʻzlar, aniq segmentatsiya va muntazam tozalash",
          },
          {
            criterion: "Analitika",
            typical: "Konversiyalar ulanmagan yoki faqat sahifa koʻrish",
            aidesign: "Enhanced Conversions + CRM oflayn sotuv signallari",
          },
          {
            criterion: "Akkaunt egaligi",
            typical: "Agentlik oʻz akkauntida yuritadi, kirish yopiq",
            aidesign: "100% sizning Google Ads akkauntingiz va toʻliq shaffoflik",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Talab va raqobatchi auditi",
            detail: "Kalit soʻzlar narxi, hududiy hajm va qoʻnish sahifasi tayyorligini tekshiramiz.",
          },
          {
            step: "02",
            title: "Treking va kampaniya qurish",
            detail: "GTM, GA4, CRM eventlari hamda yuqori sifat koʻrsatkichli eʼlonlarni sozlaymiz.",
          },
          {
            step: "03",
            title: "Haftalik optimizatsiya",
            detail: "Qidiruv soʻrovlarini tozalaymiz, stavkalar va kreativlarni lid narxiga qarab yaxshilaymiz.",
          },
        ],
        faqs: [
          {
            question: "Google Ads Oʻzbekistonda oʻzbek va rus tillarida yaxshi ishlaydimi?",
            answer:
              "Ha. Biz har bir til (oʻzbek lotin/kirill, rus, ingliz) uchun alohida kampaniya, aniq eʼlon matni va mos tildagi landing sahifani bogʻlaymiz.",
          },
          {
            question: "Reklama byudjeti kimga toʻlanadi?",
            answer:
              "Reklama byudjeti toʻgʻridan-toʻgʻri sizning shaxsiy Google Ads akkauntingizga kiritiladi — yashirin ustamalar yoʻq.",
          },
          {
            question: "Saytimiz hali tayyor boʻlmasa ham Google Ads yoqish mumkinmi?",
            answer:
              "Yuqori konversiya uchun avval tezkor maqsadli sahifa (landing) kerak boʻladi — biz sahifa va Google Adsʼni bitta bogʻlamada ishga tushiramiz.",
          },
        ],
        bodyParagraphs: [
          "Google qidiruvidagi foydalanuvchi allaqachon yechim izlayotgan eng issiq xaridor hisoblanadi. Biroq notoʻgʻri sozlangan kampaniya byudjetning yarmini maqsadsiz kliklarga sarflab yuboradi.",
          "AIdesign Google Adsʼni muhandislik aniqligi bilan boshqaradi: toza semantika, tezkor landing sahifalar, aniq GTM/GA4 treking va CRM sotuv maʼlumotlari asosida oʻqitilgan algoritmlar.",
        ],
      },
      ru: {
        title: "Контекстная реклама Google Ads",
        tagline: "Поиск, Performance Max и YouTube с чистой семантикой и передачей конверсий из CRM.",
        answerSummary:
          "AIdesign настраивает и ведёт результативные кампании Google Ads (Поиск, Performance Max, Ремаркетинг, YouTube) для бизнеса в Андижане, Узбекистане и на зарубежных рынках. Мы обеспечиваем чистую семантику на UZ/RU/EN, минус-слова, Enhanced Conversions и передачу реальных продаж из CRM.",
        timeline: "Запуск за 5–10 дней · Ежемесячное ведение",
        engagementModel: "Настройка + ежемесячная оптимизация",
        deliverables: [
          {
            title: "Семантика и фильтрация трафика",
            description: "Разделение по языкам (UZ/RU/EN), регионам и коммерческим кластерам с жёсткой минус-базой.",
          },
          {
            title: "Поиск, Performance Max и YouTube",
            description: "Грамотная структура кампаний под услуги, товары и локальный/международный спрос.",
          },
          {
            title: "GA4, GTM и офлайн-конверсии CRM",
            description: "Передаём в Google не просто клики, а реальные заявки, звонки и закрытые сделки.",
          },
          {
            title: "Прозрачная отчётность",
            description: "Полный доступ к кабинету, отчёты по CPL, качеству запросов и точкам роста посадочных.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Контроль бюджета",
            typical: "Широкое соответствие сливает бюджет на мусор",
            aidesign: "Регулярная чистка поисковых запросов и минус-списки",
          },
          {
            criterion: "Обучение алгоритмов",
            typical: "Оптимизация на клики или заход на страницу",
            aidesign: "Enhanced Conversions + импорт реальных сделок из CRM",
          },
          {
            criterion: "Права на кабинет",
            typical: "Реклама крутится в закрытом аккаунте агентства",
            aidesign: "100% ваш рекламный кабинет и прозрачная статистика",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Аудит спроса и посадочных",
            detail: "Оцениваем ставки, объём запросов и конверсионную готовность сайта.",
          },
          {
            step: "02",
            title: "Аналитика и сборка кампаний",
            detail: "Настраиваем GTM, GA4, события форм/Telegram и запускаем сегментированные группы.",
          },
          {
            step: "03",
            title: "Еженедельная оптимизация",
            detail: "Чистим запросы, тестируем объявления и снижаем стоимость целевого лида.",
          },
        ],
        faqs: [
          {
            question: "Работает ли Google Ads одновременно на узбекском и русском в Узбекистане?",
            answer:
              "Да. Мы разделяем кампании по языкам и ведём пользователя на посадочную страницу на том языке, на котором он искал.",
          },
          {
            question: "Куда оплачивается рекламный бюджет?",
            answer:
              "Бюджет оплачивается напрямую в ваш собственный аккаунт Google Ads без скрытых наценок.",
          },
          {
            question: "Что если текущий сайт плохо конвертирует трафик?",
            answer:
              "Мы можем доработать посадочную страницу или собрать быстрый целевой лендинг в одной связке с запуском рекламы.",
          },
        ],
        bodyParagraphs: [
          "Google Поиск даёт самый горячий коммерческий спрос: человек сам ищет конкретную услугу или товар прямо сейчас.",
          "Мы выстраиваем Google Ads как управляемую систему привлечения — без слива на нецелевые запросы, с прозрачной аналитикой и обучением алгоритмов на реальных продажах.",
        ],
      },
      en: {
        title: "Google Ads",
        tagline: "High-intent Search, Performance Max & YouTube acquisition wired into real CRM conversions.",
        answerSummary:
          "AIdesign builds and manages performance-driven Google Ads campaigns (Search, Performance Max, Remarketing, YouTube) across Uzbekistan, CIS, and global markets. We combine clean multilingual keyword architecture, strict negative lists, GA4/GTM Enhanced Conversions, and offline CRM deal feedback to maximize return on ad spend.",
        timeline: "5–10 day launch · Monthly management",
        engagementModel: "Account architecture + monthly optimization",
        deliverables: [
          {
            title: "Multilingual Semantic Architecture",
            description: "Clean UZ, RU, and EN campaign segmentation with disciplined negative keyword governance.",
          },
          {
            title: "Search, PMax, Remarketing & YouTube",
            description: "Structured ad groups tailored by service line, city, and regional/export buyer intent.",
          },
          {
            title: "GA4, GTM & Offline CRM Conversions",
            description: "Feed qualified leads and closed deals back into Google bidding algorithms.",
          },
          {
            title: "Full Account Ownership & Reporting",
            description: "Transparent client-owned ad accounts with clear CPL, query hygiene, and landing insights.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Query Hygiene",
            typical: "Broad match burns spend on irrelevant clicks",
            aidesign: "Tight intent clusters & weekly search-term pruning",
          },
          {
            criterion: "Conversion Signals",
            typical: "Optimizing for raw clicks or pageviews",
            aidesign: "Enhanced Conversions + CRM qualified lead feedback",
          },
          {
            criterion: "Ownership",
            typical: "Opaque agency-owned ad accounts",
            aidesign: "100% client-owned Google Ads & GA4 accounts",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Demand & Landing Audit",
            detail: "Assess keyword economics, regional volume, and landing-page conversion readiness.",
          },
          {
            step: "02",
            title: "Tracking & Campaign Build",
            detail: "Configure GTM, GA4, CRM conversion hooks, and intent-specific ad groups.",
          },
          {
            step: "03",
            title: "Weekly Bidding & Creative Tuning",
            detail: "Prune wasted spend, iterate copy, and scale profitable segments.",
          },
        ],
        faqs: [
          {
            question: "Can you run Uzbek, Russian, and English Google Ads campaigns together?",
            answer:
              "Yes. Each language runs in isolated campaigns pointing to matching localized landing pages for higher Quality Scores.",
          },
          {
            question: "Do we pay Google directly for ad spend?",
            answer:
              "Yes. Media spend goes directly into your own Google Ads account with zero hidden markup.",
          },
          {
            question: "Can you improve our landing page before turning ads on?",
            answer:
              "Yes — because we are a full engineering agency, we align landing speed and messaging directly with campaign launch.",
          },
        ],
        bodyParagraphs: [
          "Google Search captures customers at the exact moment they are ready to compare and buy — provided wasted queries and weak tracking do not erode your budget.",
          "AIdesign manages Google Ads with technical rigor: tight multilingual keyword structure, fast landing pages, and real CRM revenue feedback.",
        ],
      },
    },
  },
  {
    slug: "meta-ads-smm",
    code: "12",
    pillar: "growth-search",
    sortOrder: 12,
    techStack: ["Meta Ads (Instagram / Facebook)", "Conversions API (CAPI)", "Reels & Visual Systems", "Telegram Channels", "SMM Content Engine"],
    locales: {
      uz: {
        title: "Meta Ads (Instagram/Facebook) va SMM",
        tagline: "Instagram, Facebook va Telegramʼda tizimli kontent, kuchli kreativlar va lid keltiruvchi targeting.",
        answerSummary:
          "AIdesign Oʻzbekiston va xalqaro brendlar uchun Meta Ads targeting (Instagram/Facebook) hamda strategik SMM boshqaruvini yagona oʻsish tizimi sifatida yoʻlga qoʻyadi. Biz faqat layk uchun post emas — vizual brend tizimi, Reels/kreativ sinovlari, Meta Pixel + Conversions API va CRMʼga tushuvchi barqaror murojaatlar oqimini quramiz.",
        timeline: "7–14 kunda ishga tushirish · Oylik hamkorlik",
        engagementModel: "Oylik Meta Ads + SMM retainer",
        deliverables: [
          {
            title: "SMM strategiya va vizual tizim",
            description: "Rubrikator, oʻzbek va rus tillarida tahririy uslub, dizayn shablonlari va kontent-reja.",
          },
          {
            title: "Meta Ads targeting va kreativ testlari",
            description: "Instagram Direct, Telegram, Lead Forms va sayt konversiyalariga qaratilgan A/B kampaniyalar.",
          },
          {
            title: "Meta Pixel + Conversions API (CAPI)",
            description: "Server tomonida event uzatish va retargeting voronkasi orqali lid narxini tushirish.",
          },
          {
            title: "Telegram kanal va lid qayta ishlash integratsiyasi",
            description: "Instagramʼdan kelgan murojaatlarni CRM va Telegram savdo voronkasiga ulash.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Maqsad",
            typical: "Faqat qamrov, layk va tasodifiy postlar",
            aidesign: "Brend obroʻsi + CRMʼdagi real lid va takroriy savdo",
          },
          {
            criterion: "Texnik kuzatuv",
            typical: "«Boost Post» tugmasi bilan reklama",
            aidesign: "Ads Manager, Meta Pixel + CAPI va koʻp bosqichli retargeting",
          },
          {
            criterion: "Dizayn sifati",
            typical: "Bir-biriga oʻxshash shablon slaydlar",
            aidesign: "Agentlik brending standartidagi noyob vizual til",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Brend va auditoriya xaritasi",
            detail: "Mahsulot afzalliklari, mijoz eʼtirozlari va kontent ustunlarini belgilaymiz.",
          },
          {
            step: "02",
            title: "Kontent ishlab chiqarish va Ads sozlash",
            detail: "Kreativlar, Reels ssenariylari, Pixel/CAPI va maqsadli kampaniyalarni tayyorlaymiz.",
          },
          {
            step: "03",
            title: "Tahlil va kreativ yangilash",
            detail: "Har hafta CTR/CPL tahlili asosida zaif kreativlarni almashtirib, eng yaxshisini masshtablaymiz.",
          },
        ],
        faqs: [
          {
            question: "Faqat Meta Ads targetingni SMMʼsiz buyurtma qilsa boʻladimi?",
            answer:
              "Ha. Agar ichki kontent jamoangiz boʻlsa, biz faqat Meta Ads strategiya, kreativ brif, CAPI treking va performance boshqaruvini olib boramiz.",
          },
          {
            question: "Instagram Direct va Lead Form murojaatlari CRMʼga avtomatik tushadimi?",
            answer:
              "Ha. Meta Lead Forms va Instagram Direct xabarlarini amoCRM, Bitrix24, Odoo yoki Telegram savdo botingizga ulab beramiz.",
          },
          {
            question: "Andijonda joyiga chiqib suratga olish va mahalliy brendlar bilan ishlash bormi?",
            answer:
              "Ha. Andijon va Fargʻona vodiysidagi mijozlar bilan oflayn kontent rejalashtirish va vizual ishlab chiqarishni tashkil qilamiz.",
          },
        ],
        bodyParagraphs: [
          "Oʻzbekistonda Instagram, Facebook va Telegram isteʼmolchi eʼtiborining asosiy maydoni hisoblanadi — ammo tasodifiy postlar va «Boost» tugmasi barqaror savdo keltirmaydi.",
          "AIdesign SMM va Meta Adsʼni yagona muhandislik va dizayn tizimiga birlashtiradi: kuchli vizual identifikatsiya, tizimli kreativ testlari, CAPI retargeting va CRMʼgacha aniq hisob-kitob.",
        ],
      },
      ru: {
        title: "Таргетинг Meta Ads и SMM",
        tagline: "Системный контент, сильный визуал и performance-таргетинг в Instagram, Facebook и Telegram.",
        answerSummary:
          "AIdesign объединяет таргетированную рекламу Meta Ads (Instagram и Facebook) с системным SMM и Telegram-маркетингом для компаний Андижана, Узбекистана и СНГ. Мы строим визуальную систему, тестируем креативы, подключаем Pixel + Conversions API и доводим заявки прямо до CRM.",
        timeline: "Запуск за 7–14 дней · Ежемесячное ведение",
        engagementModel: "Ежемесячный пакет Meta Ads + SMM",
        deliverables: [
          {
            title: "SMM-стратегия и визуальная система",
            description: "Рубрикатор, контент-план на UZ и RU, фирменные шаблоны и сценарии Reels.",
          },
          {
            title: "Meta Ads в Ads Manager",
            description: "Кампании на сайт, лид-формы, Instagram Direct и Telegram с регулярным A/B-тестом креативов.",
          },
          {
            title: "Meta Pixel + Conversions API (CAPI)",
            description: "Серверная передача событий и многоступенчатый ретаргетинг для снижения цены лида.",
          },
          {
            title: "Связка соцсетей с CRM",
            description: "Автоматическая передача заявок из Direct и Lead Forms в CRM/Odoo и отдел продаж.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Фокус работы",
            typical: "Красивые посты ради охватов и лайков",
            aidesign: "Узнаваемость бренда + поток целевых лидов в CRM",
          },
          {
            criterion: "Рекламный стек",
            typical: "Кнопка «Продвигать публикацию»",
            aidesign: "Ads Manager, Pixel + CAPI и системный ретаргетинг",
          },
          {
            criterion: "Визуал",
            typical: "Шаблонные картинки из стоков",
            aidesign: "Авторский дизайн на уровне бренд-студии",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Стратегия и позиционирование",
            detail: "Формируем офферы, сегменты аудитории, рубрики и KPI по заявкам.",
          },
          {
            step: "02",
            title: "Продакшн и запуск Meta Ads",
            detail: "Готовим визуалы, тексты, подключаем Pixel/CAPI и запускаем тестовые связки.",
          },
          {
            step: "03",
            title: "Аналитика и ротация креативов",
            detail: "Еженедельно анализируем CPL, обновляем креативы и масштабируем связки с лучшим ROI.",
          },
        ],
        faqs: [
          {
            question: "Можно ли заказать только таргетинг Meta Ads без ведения SMM?",
            answer:
              "Да. Если контент создаётся внутри компании, мы берём на себя стратегию таргета, ТЗ на креативы, трекинг CAPI и управление бюджетом.",
          },
          {
            question: "Интегрируете ли заявки из Instagram Direct и лид-форм в CRM?",
            answer:
              "Да. Все обращения автоматически попадают в amoCRM, Bitrix24, Odoo или Telegram-бота отдела продаж.",
          },
          {
            question: "Работаете ли с локальными брендами в Андижане и Ферганской долине?",
            answer:
              "Да. Ведём как локальный бизнес в Андижане и Ташкенте, так и онлайн-проекты по всему региону.",
          },
        ],
        bodyParagraphs: [
          "Instagram, Facebook и Telegram — главные каналы ежедневного внимания в Узбекистане. Чтобы они приносили предсказуемую выручку, дизайн контента должен работать в связке с профессиональной таргетированной рекламой.",
          "AIdesign объединяет сильный брендовый визуал, еженедельные тесты креативов, серверную аналитику CAPI и прямую интеграцию заявок с вашей CRM.",
        ],
      },
      en: {
        title: "Meta Ads & SMM",
        tagline: "Design-grade social systems, Reels creative testing & full-funnel Instagram/Facebook acquisition.",
        answerSummary:
          "AIdesign unites Meta Ads performance marketing (Instagram & Facebook) with strategic SMM and Telegram channel growth for regional and international brands. We replace vanity posting and 'Boost Post' habits with cohesive brand visuals, systematic creative testing, Pixel + Conversions API tracking, and CRM-connected lead pipelines.",
        timeline: "7–14 day launch · Monthly partnership",
        engagementModel: "Monthly Meta Ads + SMM retainer",
        deliverables: [
          {
            title: "SMM Strategy & Visual Identity Kit",
            description: "Editorial calendar across UZ/RU/EN, custom design templates, and Reels production briefs.",
          },
          {
            title: "Full-Funnel Meta Ads Management",
            description: "Structured Ads Manager campaigns targeting website conversions, Lead Forms, Direct, and Telegram.",
          },
          {
            title: "Meta Pixel + Conversions API (CAPI)",
            description: "Server-side event tracking and segmented retargeting loops that lower acquisition cost.",
          },
          {
            title: "CRM & Sales Pipeline Sync",
            description: "Route Instagram DMs and Meta Lead Form inquiries straight into CRM/Odoo with zero manual copy-paste.",
          },
        ],
        comparisonRows: [
          {
            criterion: "Success Metric",
            typical: "Likes, vanity reach & irregular posts",
            aidesign: "Brand equity + verified CRM leads & repeat buyers",
          },
          {
            criterion: "Media Buying",
            typical: "In-app Boost Post button",
            aidesign: "Ads Manager, Pixel + CAPI & structured retargeting",
          },
          {
            criterion: "Creative Craft",
            typical: "Generic stock-template carousels",
            aidesign: "Studio-grade design systems aligned with your brand",
          },
        ],
        processSteps: [
          {
            step: "01",
            title: "Audience & Offer Blueprint",
            detail: "Define positioning angles, buyer objections, content pillars, and target CPL.",
          },
          {
            step: "02",
            title: "Creative Production & CAPI Setup",
            detail: "Produce visual/video creative batches, wire Pixel + CAPI, and launch structured tests.",
          },
          {
            step: "03",
            title: "Creative Iteration & Scale",
            detail: "Rotate winning angles weekly and scale campaigns anchored to real sales feedback.",
          },
        ],
        faqs: [
          {
            question: "Can we hire AIdesign solely for Meta Ads without full SMM management?",
            answer:
              "Yes. We happily run standalone performance buying, creative briefs, and CAPI attribution alongside your internal content team.",
          },
          {
            question: "Do Instagram DMs and Meta Lead Forms sync automatically into our CRM?",
            answer:
              "Yes. We connect Meta lead sources directly into amoCRM, Bitrix24, Odoo, or Telegram sales alerts.",
          },
          {
            question: "Do you work with both Andijan/Uzbekistan businesses and international brands?",
            answer:
              "Yes — our trilingual team manages localized Uzbek/Russian campaigns as well as global English funnels.",
          },
        ],
        bodyParagraphs: [
          "Instagram, Facebook, and Telegram command daily attention across Uzbekistan and global consumer markets — yet erratic posting and boosted posts rarely produce predictable revenue.",
          "AIdesign combines studio-grade visual design with disciplined Meta Ads media buying, server-side CAPI tracking, and direct CRM integration.",
        ],
      },
    },
  },
];
