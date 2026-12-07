import type { Locale } from "../lib/i18n";

export interface ProjectLocaleCopy {
  title: string;
  industry: string;
  scope: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  bodyParagraphs: string[];
}

export interface ProjectDefinition {
  slug: string;
  client: string;
  liveUrl: string;
  sortOrder: number;
  accentLabel: string;
  scopeTags: string[];
  locales: Record<Locale, ProjectLocaleCopy>;
}

export const PROJECTS_DATA: ProjectDefinition[] = [
  {
    slug: "tores-ai-dubai",
    client: "Tores.ai / Top Real Estate Dubai",
    liveUrl: "https://tores.ai/",
    sortOrder: 1,
    accentLabel: "PROPTECH · DUBAI",
    scopeTags: ["UX/UI Design", "Web Development", "Information Architecture"],
    locales: {
      uz: {
        title: "Tores.ai — Dubay koʻchmas mulk kashfiyot platformasi",
        industry: "AI PropTech va Koʻchmas mulk (BAA)",
        scope: "Veb-dizayn, UX/UI va veb-ishlab chiqish",
        summary:
          "Investorlar va xaridorlarga Dubaydagi eng yaxshi turar-joy va investitsion loyihalarni solishtirishga yordam beruvchi AI-yoʻnaltirilgan koʻchmas mulk veb-platformasining dizayni va ishlab chiqilishi.",
        challenge:
          "Dubay koʻchmas mulk bozorida yuzlab quruvchilar (Emaar, Sobha, Ellington, Meraas) va murakkab investitsion mezonlar mavjud. Platforma oddiy rieltorlik katalogidan ajralib turishi va foydalanuvchini tezda toʻgʻri toʻplamga olib borishi kerak edi.",
        solution:
          "AIdesign jamoasi investitsion ssenariylar (ijara daromadliligi, erta bosqichdagi loyihalar, oilaviy tumanlar, top quruvchilar) boʻyicha aniq navigatsiya, tezkor kartochka tizimi va toʻliq moslashuvchan veb-interfeysni loyihalab ishlab chiqdi.",
        deliverables: [
          "Toʻliq axborot arxitekturasi va kategoriya navigatsiyasi",
          "Komponentlar dizayn tizimi va responsiv UX/UI",
          "Katalog va saralangan toʻplamlar uchun veb-ishlab chiqish",
          "SEO-tuzilmali sahifa ierarxiyasi",
        ],
        bodyParagraphs: [
          "Tores.ai (TopRealEstateDubai.com) oddiy koʻchmas mulk agentligi emas, balki xaridor va investorlar uchun maʼlumotga asoslangan tanlov yoʻriqnomasi sifatida pozitsionlangan.",
          "Biz murakkab koʻchmas mulk tanlovlarini tushunarli vizual ierarxiyaga keltirib, desktop va mobil qurilmalarda yengil ishlaydigan veb-tajriba yaratdik.",
        ],
      },
      ru: {
        title: "Tores.ai — AI-платформа подбора недвижимости в Дубае",
        industry: "PropTech и недвижимость (ОАЭ)",
        scope: "Веб-дизайн, UX/UI и веб-разработка",
        summary:
          "Проектирование интерфейса и веб-разработка для AI-гида по недвижимости Дубая (Tores.ai / Top Real Estate Dubai), ориентированного на инвесторов и покупателей жилья.",
        challenge:
          "Рынок Дубая перенасыщен однотипными каталогами агентств. Платформе требовалась ясная структура подборов по инвестиционным сценариям, районам и ведущим застройщикам (Emaar, Sobha, Meraas, Ellington).",
        solution:
          "Мы спроектировали чистую информационную архитектуру, систему карточек подборок (доходность, старт продаж, семейные районы, рейтинги застройщиков) и реализовали быстрый адаптивный веб-интерфейс.",
        deliverables: [
          "Информационная архитектура и навигация по сценариям выбора",
          "Адаптивный UX/UI и модульная дизайн-система",
          "Веб-разработка витрины и страниц подборок",
          "Чистая SEO-структура страниц каталога",
        ],
        bodyParagraphs: [
          "Tores.ai (TopRealEstateDubai.com) позиционируется как независимый AI-навигатор по лучшим объектам Дубая.",
          "Наша задача в рамках веб-дизайна и разработки заключалась в том, чтобы сделать сложный выбор недвижимости визуально прозрачным, быстрым и удобным с мобильных устройств.",
        ],
      },
      en: {
        title: "Tores.ai — Dubai AI Real Estate Discovery Platform",
        industry: "PropTech & Real Estate (UAE)",
        scope: "Website Design, UX/UI & Development",
        summary:
          "Website design, UX/UI architecture, and web development for Tores.ai (Top Real Estate Dubai), an AI-guided property discovery platform for Dubai homebuyers and investors.",
        challenge:
          "Dubai's property market is crowded with cluttered brokerage listings. The platform needed clear investor-first navigation across developers (Emaar, Sobha, Meraas, Ellington), neighborhoods, and yield strategies.",
        solution:
          "We designed a structured scenario-led information architecture, responsive card systems for curated investment picks, and engineered a fast, search-ready web experience.",
        deliverables: [
          "Investor & buyer scenario information architecture",
          "Responsive UX/UI & reusable component system",
          "Production frontend web development",
          "Search-friendly category & pick page hierarchy",
        ],
        bodyParagraphs: [
          "Tores.ai (operating alongside TopRealEstateDubai.com) positions itself as an analytical AI property guide rather than a traditional brokerage.",
          "Our web design and development work translated complex neighborhood, developer, and investment categories into an intuitive, scannable discovery interface.",
        ],
      },
    },
  },
  {
    slug: "rekap-ai",
    client: "Rekap.ai",
    liveUrl: "https://www.rekap.ai/",
    sortOrder: 2,
    accentLabel: "AI SAAS · ENTERPRISE",
    scopeTags: ["Webflow Development", "UX/UI Design", "Enterprise Positioning"],
    locales: {
      uz: {
        title: "Rekap.ai — Jamoalar uchun AI uchrashuv va bilimlar platformasi",
        industry: "Enterprise AI SaaS",
        scope: "Webflow dizayn va ishlab chiqish",
        summary:
          "Jamoaviy uchrashuvlarni transkripsiya qiluvchi, xulosa va aniq vazifalarga aylantiruvchi korporativ AI platformasi (GDPR va ISO 27001 darajasidagi) uchun Webflow sayti.",
        challenge:
          "AI uchrashuv yozuvchilari bozorida raqobat kuchli. Rekap.ai oddiy transkripsiya vositasi emas, balki korporativ xavfsizlik va maxsus AI modullariga ega jiddiy platforma ekanligini tez tushuntirishi lozim edi.",
        solution:
          "Mahsulot imkoniyatlari, desktop demo bloki, korporativ xavfsizlik afzalliklari va aniq harakatga chaqiruvlar (CTA) bilan tuzilgan toza Webflow arxitekturasi yaratildi.",
        deliverables: [
          "SaaS mahsulot hikoyasi va sahifa tuzilmasi",
          "Webflow dizayn va shablonsiz ishlab chiqish",
          "Desktop ilova va funksiyalar koʻrgazma bloklari",
          "Barcha ekranlar uchun responsiv optimizatsiya",
        ],
        bodyParagraphs: [
          "Rekap.ai qoʻngʻiroqlar, video uchrashuvlar va ishchi hujjatlarni tuzilgan qarorlar va qidiriladigan bilimlar kutubxonasiga aylantiradi.",
          "AIdesign jamoasi platformaning korporativ ishonchliligini (GDPR, ISO 27001, xususiy bulut imkoniyatlari) aniq va ixcham Webflow interfeysida taqdim etdi.",
        ],
      },
      ru: {
        title: "Rekap.ai — Корпоративный AI-сервис заметок и знаний для команд",
        industry: "Enterprise AI SaaS",
        scope: "Дизайн и разработка на Webflow",
        summary:
          "Webflow-дизайн и разработка сайта для Rekap.ai — корпоративного AI-инструмента транскрибации встреч, резюме и управления командными знаниями.",
        challenge:
          "В конкурентной нише AI-транскрибаторов было важно отстроиться от простых заметочников и ясно показать корпоративный уровень продукта: кастомные AI-модули, десктоп-приложение и стандарты безопасности GDPR / ISO 27001.",
        solution:
          "Спроектирован и собран кастомный сайт на Webflow с акцентом на продуктовую ясность, структурированные блоки сценариев использования, презентацию десктоп-демо и чистую воронку регистрации.",
        deliverables: [
          "Продуктовое позиционирование и UX-структура лендинга",
          "Кастомный Webflow-дизайн и разработка",
          "Блоки демонстрации функционала и корпоративной безопасности",
          "Адаптивная вёрстка и техническая оптимизация",
        ],
        bodyParagraphs: [
          "Rekap.ai превращает звонки, встречи и документы в структурированные решения и общую базу знаний команды.",
          "В рамках Webflow-проекта мы выстроили лаконичную визуальную подачу, которая одинаково убедительно работает на B2B-команды и корпоративных заказчиков.",
        ],
      },
      en: {
        title: "Rekap.ai — Enterprise AI Meeting & Knowledge Platform",
        industry: "Enterprise AI SaaS",
        scope: "Webflow Design & Development",
        summary:
          "Custom Webflow design and development for Rekap.ai, an enterprise-grade AI meeting note-taker and team workflow platform positioned around GDPR & ISO 27001 security.",
        challenge:
          "In a crowded AI note-taking category, Rekap needed to immediately differentiate beyond basic transcription and communicate custom AI workflow modules, desktop utility, and enterprise security.",
        solution:
          "We designed and engineered a crisp, conversion-focused Webflow architecture structuring product workflows, desktop app showcase sections, security trust signals, and clear signup paths.",
        deliverables: [
          "Product narrative hierarchy & UX layout",
          "100% custom Webflow design & development",
          "Feature & enterprise security presentation modules",
          "Responsive optimization across desktop & mobile",
        ],
        bodyParagraphs: [
          "Rekap.ai turns calls, videos, emails, and documents into structured takeaways and searchable team knowledge.",
          "Our Webflow design and build translated Rekap's enterprise capabilities — including custom AI modules and private-cloud security — into a clean, credible B2B marketing experience.",
        ],
      },
    },
  },
  {
    slug: "veya-yachts",
    client: "Veya Yachts",
    liveUrl: "https://veyayacht.webflow.io/",
    sortOrder: 3,
    accentLabel: "LUXURY MARINE · YACHTS",
    scopeTags: ["Webflow Development", "Editorial UX/UI", "Configurator Entry"],
    locales: {
      uz: {
        title: "Veya Yachts — Lyuks motorli katamaranlar veb-tajribasi",
        industry: "Lyuks dengiz texnikasi va yaxtasozlik",
        scope: "Webflow dizayn va ishlab chiqish",
        summary:
          "Veya Power Catamarans (Model V53) uchun premium tahririy estetika, katamaran konfiguratoriga oʻtish va broshyura soʻrovi bilan qurilgan Webflow platformasi.",
        challenge:
          "Yuqori narx segmentidagi motorli katamaran brendi raqamli koʻrinishda ham xuddi haqiqiy kemadagi kabi kenglik, aniqlik va ishonch hissini berishi talab etildi.",
        solution:
          "Katta vizual kompozitsiya, vazmin tipografika, Veya V53 konfiguratoriga ravon oʻtish nuqtalari va diler/xaridor soʻrov formalariga ega maxsus Webflow sayti ishlab chiqildi.",
        deliverables: [
          "Premium editorial UX/UI dizayn tizimi",
          "Maxsus Webflow ishlab chiqish va animatsiya ritmi",
          "Veya V53 qayiq konfiguratoriga integratsiyalashgan oʻtish oqimi",
          "Broshyura va aloqa soʻrov formalari",
        ],
        bodyParagraphs: [
          "Veya Power Catamarans qulaylik, dengiz ishonchliligi va sarguzasht ruhini uygʻunlashtirgan zamonaviy motorli katamaranlarni ishlab chiqaradi.",
          "Biz ushbu brend xarakterini shablonsiz Webflow saytiga koʻchirib, model taqdimoti va mijoz soʻrovlarini qulay oqimga soldik.",
        ],
      },
      ru: {
        title: "Veya Yachts — Сайт люксовых моторных катамаранов",
        industry: "Премиальное яхтостроение",
        scope: "Дизайн и разработка на Webflow",
        summary:
          "Эдиториальный Webflow-сайт для бренда люксовых моторных катамаранов Veya Power Catamarans с переходом в конфигуратор модели V53 и формой запроса брошюры.",
        challenge:
          "Для премиального сегмента яхт критически важны визуальный воздух, выверенная типографика и бесшовный путь от эмоционального знакомства с моделью к конфигуратору и заявке.",
        solution:
          "Разработан кастомный Webflow-проект с кинематографичной подачей катамаранов, чёткой навигацией к конфигуратору Veya V53 и аккуратной формой запроса каталога.",
        deliverables: [
          "Премиальный эдиториальный UX/UI",
          "Кастомная сборка и плавная хореография на Webflow",
          "Интеграция точек входа в конфигуратор Veya V53",
          "Формы запроса брошюры и связи с командой",
        ],
        bodyParagraphs: [
          "Veya Power Catamarans создаёт моторные катамараны, объединяющие пространство, прочность и современный морской дизайн.",
          "Наша работа в Webflow позволила передать статус бренда и выстроить прямой маршрут покупателя к конфигурации лодки и получению спецификации.",
        ],
      },
      en: {
        title: "Veya Yachts — Luxury Power Catamarans Web Experience",
        industry: "Luxury Marine & Yachting",
        scope: "Webflow Design & Development",
        summary:
          "Editorial Webflow design and development for Veya Power Catamarans, framing the Veya V53 model with direct configurator entry and brochure inquiry flows.",
        challenge:
          "High-ticket marine craftsmanship demands digital restraint: spacious editorial pacing, sharp typography, and frictionless handoff into an interactive boat configurator.",
        solution:
          "We designed and built a custom Webflow experience pairing large-format editorial framing with clear navigation to the Veya V53 configurator and brochure request pipeline.",
        deliverables: [
          "Editorial luxury UX/UI system",
          "Custom Webflow development & refined motion pacing",
          "Direct Veya V53 boat configurator handoff flows",
          "Brochure & direct sales inquiry forms",
        ],
        bodyParagraphs: [
          "Veya Power Catamarans pairs ocean-going strength with spacious modern design for adventure-ready cruising.",
          "Our Webflow build translated that physical craftsmanship into a calm, confident digital showcase driving visitors toward boat configuration and brochure inquiries.",
        ],
      },
    },
  },
  {
    slug: "10101-art",
    client: "10101.art",
    liveUrl: "https://onboarding.10101.art/rwa",
    sortOrder: 4,
    accentLabel: "RWA · TOKENIZED ART",
    scopeTags: ["Website Design", "Web Development", "Onboarding Funnel"],
    locales: {
      uz: {
        title: "10101.art — RWA va tokenlashtirilgan sanʼat onbording platformasi",
        industry: "FinTech / RWA va Tasviriy sanʼat",
        scope: "Veb-dizayn va ishlab chiqish",
        summary:
          "Picasso, Warhol va Banksy kabi sanʼat asarlariga ulushli egalik (RWA) imkonini beruvchi 10101.art loyihasi uchun onbording veb-sahifalari dizayni va ishlab chiqilishi.",
        challenge:
          "Real aktivlarni (RWA) blokcheyn orqali tokenlashtirish yangi auditoriya uchun murakkab mavzu. Onbording sahifasi murakkab moliyaviy va bozor tahlillarini tushunarli va ishonchli qilib tushuntirishi kerak edi.",
        solution:
          "Bozor prognozlari, nufuzli tahlil manbalari va qadamma-qadam tushuntirish tuzilmasiga asoslangan zamonaviy onbording veb-tajribasi (/rwa va /fin yoʻnalishlari) yaratildi.",
        deliverables: [
          "Investorlar uchun onbording hikoya arxitekturasi",
          "Maʼlumot va manbalarni vizual strukturalash",
          "Responsiv veb-dizayn va frontend ishlab chiqish",
          "Konversiyaga yoʻnaltirilgan oʻtish bloklari",
        ],
        bodyParagraphs: [
          "10101.art blokcheyn texnologiyasini real sanʼat asarlariga ulushli egalik qilish mexanizmi bilan birlashtiradi.",
          "Bizning veb-dizayn va ishlab chiqish ishimiz RWA bozori tahlillarini va mahsulot mohiyatini yangi investorlar uchun tushunarli, ishonchli formatda ochib berdi.",
        ],
      },
      ru: {
        title: "10101.art — Онбординг-платформа RWA и токенизированного искусства",
        industry: "FinTech / RWA и арт-рынок",
        scope: "Веб-дизайн и веб-разработка",
        summary:
          "Дизайн и веб-разработка онбординг-страниц (/rwa, /fin) для 10101.art — платформы долевого владения произведениями Пикассо, Уорхола и Бэнкси на базе RWA.",
        challenge:
          "Рынок токенизации реальных активов (RWA) требует высокого доверия и ясной подачи аналитики, чтобы инвестор без крипто-барьера понял механику владения искусством.",
        solution:
          "Спроектированы и разработаны структурированные онбординг-страницы с понятным объяснением рынка RWA, ссылками на отраслевые прогнозы и чистым визуальным ритмом.",
        deliverables: [
          "Архитектура инвесторского онбординга",
          "Визуальная подача рыночной аналитики и тезисов",
          "Адаптивный веб-дизайн и фронтенд-разработка",
          "Сценарии вовлечения и перехода в продукт",
        ],
        bodyParagraphs: [
          "10101.art открывает доступ к долевому владению мировыми шедеврами искусства через механику RWA.",
          "В рамках веб-дизайна и разработки мы превратили сложную финтех-тему в последовательный, убедительный и технически чистый онбординг.",
        ],
      },
      en: {
        title: "10101.art — RWA & Tokenized Fine Art Onboarding",
        industry: "FinTech / RWA & Fine Art",
        scope: "Website Design & Development",
        summary:
          "Website design and development for 10101.art's RWA onboarding experiences (/rwa and /fin), explaining fractional ownership of works by Picasso, Warhol, and Banksy.",
        challenge:
          "Real-World Asset (RWA) tokenization can feel opaque to traditional art collectors and investors. The onboarding flow needed institutional clarity and credible market framing.",
        solution:
          "We designed and developed structured onboarding web pages that present RWA market research, asset-backed ownership mechanics, and clear investor progression without visual clutter.",
        deliverables: [
          "Investor-grade onboarding narrative & UX",
          "Structured presentation of market forecasts & sources",
          "Responsive web design & frontend build",
          "Conversion-aligned onboarding flow",
        ],
        bodyParagraphs: [
          "10101.art uses blockchain infrastructure to enable fractional ownership in blue-chip physical artworks.",
          "Our web design and development engagement focused on communicating complex RWA market fundamentals cleanly so prospective investors could evaluate the concept with confidence.",
        ],
      },
    },
  },
  {
    slug: "boxberry-franchise",
    client: "Boxberry (Franchise Portal)",
    liveUrl: "https://fr.boxberry.ru/",
    sortOrder: 5,
    accentLabel: "LOGISTICS · ENTERPRISE",
    scopeTags: ["Website Design", "Web Development", "B2B Franchise Funnel"],
    locales: {
      uz: {
        title: "Boxberry — Yirik logistika tarmogʻi franshiza veb-portali",
        industry: "Logistika va elektron tijorat infratuzilmasi",
        scope: "Veb-dizayn va ishlab chiqish",
        summary:
          "Yirik yetkazib berish tarmogʻi Boxberry (keyinchalik Yandex Delivery tarkibiga integratsiya qilingan) uchun B2B franshiza veb-portalining dizayni va ishlab chiqilishi.",
        challenge:
          "Minglab topshirish punktlariga ega logistika tarmogʻi yangi franshiza hamkorlarini jalb qilish uchun moliyaviy shartlar, ishga tushirish bosqichlari va ariza topshirish jarayonini aniq tushuntiruvchi B2B sahifaga muhtoj edi.",
        solution:
          "Tadbirkorlar uchun tushunarli franshiza tuzilmasi, talablar va afzalliklar ierarxiyasi hamda yuqori tezlikda ishlovchi B2B veb-portal ishlab chiqildi.",
        deliverables: [
          "B2B franshiza axborot arxitekturasi",
          "Korporativ brendga mos veb-dizayn",
          "Responsiv frontend ishlab chiqish",
          "Hamkorlik arizalari uchun konversiya oqimi",
        ],
        bodyParagraphs: [
          "Boxberry minglab buyurtma topshirish punktlari orqali elektron tijorat logistikasining yirik ishtirokchisi sifatida faoliyat yuritgan va keyinchalik Yandex Delivery ekotizimi bilan birlashgan.",
          "AIdesign ushbu loyiha doirasida franshiza yoʻnalishi (fr.boxberry.ru) uchun tushunarli B2B veb-dizayn va ishlab chiqishni bajargan.",
        ],
      },
      ru: {
        title: "Boxberry — Веб-портал франшизы логистической сети",
        industry: "Логистика и e-commerce инфраструктура",
        scope: "Веб-дизайн и веб-разработка",
        summary:
          "Веб-дизайн и разработка B2B-портала франшизы (fr.boxberry.ru) для крупной федеральной службы доставки Boxberry (впоследствии объединённой с Яндекс Доставкой).",
        challenge:
          "Крупной логистической сети требовалась ясная B2B-презентация модели франшизы пунктов выдачи: требования, этапы запуска и удобная подача заявки для предпринимателей.",
        solution:
          "Мы спроектировали и разработали структурированный веб-портал с логичной подачей условий партнёрства, фирменной визуальной дисциплиной и адаптивной вёрсткой.",
        deliverables: [
          "B2B-архитектура презентации франшизы",
          "Веб-дизайн в соответствии с фирменным стилем",
          "Адаптивная веб-разработка портала",
          "Сценарии сбора партнёрских заявок",
        ],
        bodyParagraphs: [
          "Boxberry — одна из крупнейших логистических сетей для интернет-магазинов, впоследствии вошедшая в инфраструктуру Яндекс Доставки.",
          "В рамках проекта fr.boxberry.ru наша команда выполнила веб-дизайн и разработку портала привлечения партнёров по франшизе.",
        ],
      },
      en: {
        title: "Boxberry — Logistics Network Franchise Web Portal",
        industry: "Logistics & E-Commerce Infrastructure",
        scope: "Website Design & Development",
        summary:
          "B2B franchise portal web design and development (fr.boxberry.ru) for major parcel delivery network Boxberry (subsequently integrated into Yandex Delivery).",
        challenge:
          "Recruiting franchise pickup-point operators at national scale required clear B2B communication of operational requirements, rollout steps, and partner onboarding.",
        solution:
          "We delivered structured B2B information architecture, brand-aligned UI design, and responsive web development focused on partner clarity and inquiry conversion.",
        deliverables: [
          "B2B franchise information architecture",
          "Brand-aligned corporate web design",
          "Responsive frontend implementation",
          "Partner inquiry conversion flows",
        ],
        bodyParagraphs: [
          "Boxberry operated a nationwide e-commerce parcel network spanning thousands of pickup points before merging operations into Yandex Delivery.",
          "Our scope covered website design and development for the franchise acquisition portal (fr.boxberry.ru), structuring partnership terms into a clear B2B web experience.",
        ],
      },
    },
  },
];
