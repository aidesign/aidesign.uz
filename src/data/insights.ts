import type { Locale } from "../lib/i18n";
import type { FaqItem } from "./services-types";

export interface InsightLocaleCopy {
  title: string;
  excerpt: string;
  answerSummary: string;
  readingTime: string;
  sections: Array<{ heading: string; paragraphs: string[] }>;
  faqs: FaqItem[];
}

export interface InsightDefinition {
  slug: string;
  topicSlug: string;
  updatedAt: string;
  locales: Record<Locale, InsightLocaleCopy>;
}

export const INSIGHTS_DATA: InsightDefinition[] = [
  {
    slug: "seo-geo-aeo-guide-uzbekistan",
    topicSlug: "seo-geo-aeo",
    updatedAt: "2026-12-08",
    locales: {
      uz: {
        title: "SEO, GEO va AEO: Oʻzbekiston bizneslari Google, Yandex, ChatGPT va Perplexityʼda qanday koʻrinadi",
        excerpt:
          "Anʼanaviy qidiruv (Google va Yandex) hamda generativ AI javob tizimlarida (ChatGPT, Perplexity, AI Overviews) iqtibos olish uchun toʻliq texnik arxitektura.",
        answerSummary:
          "Google, Yandex va AI javob tizimlarida bir vaqtda koʻrinish uchun uch qatlam zarur: (1) server tomonida renderlanadigan tez HTML va toʻgʻri UZ/RU/EN hreflang, (2) bogʻlangan JSON-LD @graph entity maʼlumotlari hamda aniq javob bloklari, (3) Bing, Yandex, Google indeksatsiyasi va /llms.txt kabi mashina-oʻqiladigan fayllar.",
        readingTime: "6 daqiqa",
        sections: [
          {
            heading: "Nega faqat Google Search Console yetarli emas",
            paragraphs: [
              "Oʻzbekistondagi koʻplab kompaniyalar saytni faqat Googleʼga qoʻshish bilan cheklanadi. Natijada ikki yirik kanal boy beriladi: mintaqaviy ulushi katta boʻlgan Yandex va ChatGPT Search hamda Copilot uchun asosiy indeks boʻlib xizmat qiluvchi Bing.",
              "Agar sahifa Bing yoki Google indeksida boʻlmasa, AI tizimlari uni iqtibos qila olmaydi. Shuning uchun birinchi qadam — Google Search Console, Yandex Webmaster va Bing Webmaster Toolsʼda toza XML sitemap va xatosiz canonical tekshiruvi.",
            ],
          },
          {
            heading: "Extractable (ajratib olinadigan) kontent tuzilmasi",
            paragraphs: [
              "AI tizimlari butun sahifani emas, mustaqil maʼnoga ega aniq parchalarni ajratib oladi. Har bir xizmat sahifasi 40–60 soʻzli toʻgʻridan-toʻgʻri taʼrif bilan boshlanishi, natijalar roʻyxati, taqqoslash jadvali va real FAQ bloklarini oʻz ichiga olishi kerak.",
              "Muhim qoida: AI uchun alohida sunʼiy matn yozilmaydi va kalit soʻzlar toʻldirilmaydi — odamlar uchun tushunarli, faktlarga asoslangan tuzilma ham Google AI Overviews, ham ChatGPT va Perplexity talablariga birdek javob beradi.",
            ],
          },
          {
            heading: "JSON-LD @graph va /llms.txt roli",
            paragraphs: [
              "Server tomonida HTML ichida berilgan Organization/LocalBusiness, Service va FAQPage JSON-LD bloklari kompaniyaning Andijondagi manzili, xizmatlari va aloqa kanallarini aniq entity sifatida bogʻlaydi.",
              "/llms.txt va /services.md fayllari esa avtonom AI agentlari hamda ChatGPT/Claude kabi tizimlarga skriptlarsiz toʻliq xizmat katalogini oʻqish imkonini beradi.",
            ],
          },
        ],
        faqs: [
          {
            question: "llms.txt Google reytingini toʻgʻridan-toʻgʻri oshiradimi?",
            answer:
              "Google AI Overviews uchun llms.txt shart emas, lekin u ChatGPT, Claude, Perplexity va avtonom AI agentlari saytingizni aniq tushunishiga yordam beradi va Google SEOʼga hech qanday zarar yetkazmaydi.",
          },
          {
            question: "Koʻp tilli saytda hreflang xatosi nimaga olib keladi?",
            answer:
              "Agar oʻzbek, rus va ingliz sahifalari bir-biriga oʻzaro (reciprocal) hreflang bermasa yoki barcha tillar bitta tilga canonical qilib qoʻyilsa, qidiruv tizimi boshqa tillardagi sahifalarni indeksdan chiqarib yuboradi.",
          },
        ],
      },
      ru: {
        title: "SEO, GEO и AEO: как бизнесу в Узбекистане попадать в Google, Яндекс, ChatGPT и Perplexity",
        excerpt:
          "Практическая инженерная схема: серверный HTML, мультиязычный hreflang, граф JSON-LD, индексация Bing/Яндекс и слой /llms.txt.",
        answerSummary:
          "Чтобы компанию одновременно находили в Google, Яндексе и цитировали в ChatGPT, Perplexity и Google AI Overviews, нужны три слоя: быстрый серверный HTML с взаимным UZ/RU/EN hreflang, связный JSON-LD @graph с извлекаемой структурой ответов и открытая индексация в Google, Яндексе и Bing плюс /llms.txt.",
        readingTime: "6 мин",
        sections: [
          {
            heading: "Индексация в трёх системах: Google, Яндекс и Bing",
            paragraphs: [
              "Большинство сайтов в регионе проверяют только Google Search Console, забывая про Яндекс (высокая доля локального коммерческого спроса) и Bing (индексная база для ChatGPT Search и Copilot).",
              "Нейросеть не может процитировать страницу, которой нет в её поисковом индексе. Базовая гигиена — чистые XML-карты с hreflang, отсутствие JS-пустышек и регистрация во всех трёх вебмастерах.",
            ],
          },
          {
            heading: "Структура извлекаемых ответов без спама",
            paragraphs: [
              "Генеративные движки извлекают законченные смысловые фрагменты: чёткое определение на 40–60 слов в начале страницы, таблицы сравнения, нумерованные этапы и честные FAQ.",
              "Переспам ключами снижает и классические позиции, и видимость в ИИ. Выигрывает структурированная экспертная подача с актуальной датой обновления и реальными фактами.",
            ],
          },
          {
            heading: "JSON-LD @graph и машиночитаемый слой /llms.txt",
            paragraphs: [
              "Серверный JSON-LD @graph связывает сущность компании (адрес в Андижане, координаты, услуги, основатель, профили) с каждой конкретной услугой и FAQ.",
              "Эндпоинты /llms.txt, /llms-full.txt и /services.md позволяют ИИ-ассистентам и покупательским агентам считывать каталог услуг и сроки без парсинга сложного интерфейса.",
            ],
          },
        ],
        faqs: [
          {
            question: "Влияет ли /llms.txt напрямую на позиции в Google?",
            answer:
              "Google опирается на базовые сигналы поиска и E-E-A-T, но /llms.txt помогает не-Google ИИ-системам и агентам точно считывать ваши услуги, не мешая Google.",
          },
          {
            question: "Какая самая частая ошибка в мультиязычном SEO (UZ/RU/EN)?",
            answer:
              "Кросс-языковой canonical (когда /ru и /en указывают canonical на корневую страницу) и перевод только меню при непереведённом основном тексте.",
          },
        ],
      },
      en: {
        title: "SEO, GEO & AEO: How Businesses Get Found in Google, Yandex, ChatGPT & Perplexity",
        excerpt:
          "A technical blueprint uniting server-rendered HTML, reciprocal UZ/RU/EN hreflang, SSR JSON-LD entity graphs, multi-engine indexing, and /llms.txt.",
        answerSummary:
          "Winning simultaneously in Google, Yandex, and AI assistants requires three coordinated layers: fast server-rendered HTML with reciprocal UZ/RU/EN hreflang, linked SSR JSON-LD @graph markup paired with extractable answer-first copy, and verified indexation across Google, Yandex, and Bing plus agent-readable /llms.txt endpoints.",
        readingTime: "6 min read",
        sections: [
          {
            heading: "Indexation Across Google, Yandex & Bing Comes First",
            paragraphs: [
              "An AI assistant cannot cite a page absent from its underlying search index. Across Uzbekistan and CIS, Yandex carries critical regional demand while Bing powers ChatGPT Search and Copilot retrieval.",
              "Registering clean multilingual sitemaps across Google Search Console, Yandex Webmaster, and Bing Webmaster Tools is mandatory before content iteration.",
            ],
          },
          {
            heading: "Extractable, People-First Page Structure",
            paragraphs: [
              "AI answer engines extract self-contained passages rather than reading vague marketing copy. Leading every service page with a concrete 40–60 word summary, comparison matrix, numbered steps, and natural-language FAQs improves both human clarity and machine extraction.",
              "Avoid separate 'AI-only' pages or keyword stuffing — Google's AI features evaluate the same core quality and E-E-A-T standards as standard Search.",
            ],
          },
          {
            heading: "SSR JSON-LD @graph & Agent Discovery Files",
            paragraphs: [
              "Rendering linked JSON-LD directly inside server HTML (Organization/LocalBusiness, Service, FAQPage, Article, BreadcrumbList) gives every crawler deterministic entity facts.",
              "Complementing HTML with /llms.txt, /llms-full.txt, and /services.md lets ChatGPT, Perplexity, Claude, and autonomous buying agents inspect your complete offer catalog cleanly.",
            ],
          },
        ],
        faqs: [
          {
            question: "Does llms.txt boost Google AI Overviews directly?",
            answer:
              "Google states no special files are required for AI Overviews, but /llms.txt and /services.md materially help non-Google AI engines and buying agents parse your business accurately with zero downside for Google.",
          },
          {
            question: "What breaks multilingual SEO most often?",
            answer:
              "Cross-locale canonical tags pointing non-default languages back to the root URL, missing self-referencing hreflang links, and partially translated boilerplate pages.",
          },
        ],
      },
    },
  },
  {
    slug: "odoo-vs-custom-erp-uzbekistan",
    topicSlug: "odoo-erp",
    updatedAt: "2026-12-08",
    locales: {
      uz: {
        title: "Odoo ERP va individual CRM/ERP: Oʻzbekiston kompaniyalari uchun toʻgʻri tanlov",
        excerpt:
          "Ishlab chiqarish, ombor va savdo korxonalari qachon tayyor Odoo modullarini tanlashi, qachon esa noldan ERP yozdirishi kerak.",
        answerSummary:
          "Savdo, ombor, xarid, ishlab chiqarish va moliya jarayonlarining 80%+ qismi standart qoidalarga mos kelsa, Odoo ERP eng tez va tejamkor tanlovdir (4–12 hafta). Agar korxonangiz noyob logistika/hisob formulalari, yuqori foydalanuvchi soni yoki nostandart raqamli mahsulot ustiga qurilgan boʻlsa, individual CRM/ERP uzoq muddatda ustunlik beradi.",
        readingTime: "5 daqiqa",
        sections: [
          {
            heading: "Odoo ERP qachon eng kuchli yechim boʻladi",
            paragraphs: [
              "Odoo bitta platformada CRM, Savdo, Ombor (WMS), Xarid, Ishlab chiqarish (MRP), POS va Buxgalteriya modullarini tayyor taqdim etadi. Ishlab chiqarish va ulgurji distribyutsiya korxonalari uchun bu oylarca dasturlash vaqtini tejaydi.",
              "Odooʼning eng katta kuchi — Python/OWL orqali kerakli joylarni (valyuta hisobi, Telegram bot, Payme/Click, maxsus rahbar hisobotlari) kengaytirish imkoniyatidir.",
            ],
          },
          {
            heading: "Individual CRM/ERP qachon oʻzini oqlaydi",
            paragraphs: [
              "Agar biznesingiz raqobat ustunligi aynan noyob operatsion algoritmga tayansa (masalan, maxsus logistika marshrutlash, koʻp bosqichli boʻlib toʻlash platformasi yoki SaaS ekotizim), standart ERPʼni qayta yozishdan koʻra toza TypeScript/PostgreSQL arxitekturasi yengilroq va tezroq ishlaydi.",
            ],
          },
          {
            heading: "Muvaffaqiyatli joriy etishning 3 sharti",
            paragraphs: [
              "Har qanday ERP loyihasi dastur emas, intizom sababli yutadi yoki yutqazadi: (1) ishga tushirishdan oldin jarayonlar xaritasi, (2) toza katalog va qoldiqlar migratsiyasi, (3) har bir boʻlim xodimlari uchun qisqa amaliy reglament va oflayn trening.",
            ],
          },
        ],
        faqs: [
          {
            question: "Odooʼni bosqichma-bosqich joriy qilish mumkinmi?",
            answer:
              "Ha, eng toʻgʻri yoʻl ham shu: 1-bosqichda CRM, savdo va omborni ishga tushirib, jamoa moslashgach ishlab chiqarish va moliyani ulash tavsiya etiladi.",
          },
          {
            question: "Mavjud 1C buxgalteriyasi bilan parallel ishlasa boʻladimi?",
            answer:
              "Ha. Operatsion savdo, CRM va omborni Odooʼda yuritib, rasmiy soliq hisoboti uchun 1C bilan avtomatik maʼlumot almashinuvini sozlash keng tarqalgan amaliyotdir.",
          },
        ],
      },
      ru: {
        title: "Odoo ERP или кастомная CRM/ERP: как выбрать систему компании в Узбекистане",
        excerpt:
          "Разбираем критерии выбора между внедрением Odoo и заказной разработкой ERP для производства, торговли и сервисных компаний.",
        answerSummary:
          "Если более 80% процессов компании (CRM, продажи, склад, закупки, производство, финансы) укладываются в стандартную операционную логику, Odoo ERP даёт самый быстрый запуск и предсказуемый бюджет (4–12 недель). Кастомная ERP оправдана, когда уникальная операционная модель сама является конкурентным преимуществом бизнеса.",
        readingTime: "5 мин",
        sections: [
          {
            heading: "Когда выигрывает Odoo ERP",
            paragraphs: [
              "Odoo закрывает продажи, склад (WMS), закупки, производство (MRP), POS и финансы из коробки в единой базе данных, избавляя компанию от «зоопарка» несвязанных программ.",
              "Открытая модульная архитектура на Python позволяет аккуратно добавить мультивалютность, интеграцию с Telegram, Payme/Click и обмен с 1С без переписывания ядра.",
            ],
          },
          {
            heading: "Когда нужна кастомная CRM/ERP",
            paragraphs: [
              "Если ваша бизнес-модель строится на нестандартном расчёте себестоимости, сложных ролевых кабинетах партнёров или сотнях пользователей с уникальным UX, собственная система на TypeScript и PostgreSQL оказывается чище в поддержке и не требует ежегодных лицензий за каждого сотрудника.",
            ],
          },
          {
            heading: "Три фактора успешного запуска",
            paragraphs: [
              "ERP-проекты буксуют не из-за кода, а из-за хаоса в данных. Мы начинаем с карты процессов, чистки справочников/остатков и пошагового запуска по отделам с живым обучением команды.",
            ],
          },
        ],
        faqs: [
          {
            question: "Стоит ли запускать все модули Odoo одновременно?",
            answer:
              "Нет. Надёжнее внедрять поэтапно: сначала CRM, продажи и склад, затем — производство, финансы и расширенную аналитику.",
          },
          {
            question: "Можно ли оставить 1С для регламентированной бухгалтерии?",
            answer:
              "Да. Очень популярная архитектура в Узбекистане — вести операционку в Odoo или кастомной ERP и синхронизировать проводки с 1С.",
          },
        ],
      },
      en: {
        title: "Odoo ERP vs. Custom CRM/ERP: Choosing the Right Backbone for Growing Businesses",
        excerpt:
          "How operations leaders in Uzbekistan and CIS decide between localized Odoo ERP modules and bespoke TypeScript/PostgreSQL ERP software.",
        answerSummary:
          "Choose Odoo ERP when 80%+ of your sales, warehouse, purchasing, manufacturing, and accounting workflows fit proven modular patterns — delivering a live rollout in 4–12 weeks. Choose custom CRM/ERP software when proprietary operational logic, specialized UX, or large seat counts make bespoke engineering cleaner and lower-cost over 3+ years.",
        readingTime: "5 min read",
        sections: [
          {
            heading: "Where Odoo ERP Wins",
            paragraphs: [
              "Odoo unifies CRM, Sales, Inventory (WMS), Purchasing, Manufacturing (MRP), POS, and Accounting in one relational database, eliminating months of reinventing standard operational screens.",
              "Because Odoo extends cleanly in Python and OWL, local requirements — multi-currency logic, Telegram bots, Payme/Click, and 1C accounting sync — fit cleanly without fork chaos.",
            ],
          },
          {
            heading: "Where Custom CRM/ERP Wins",
            paragraphs: [
              "When proprietary dispatch rules, custom partner portals, or industry-specific billing formulas define your edge, forcing them into a generic ERP creates brittle workarounds. A focused custom TypeScript/PostgreSQL ERP ships faster UI and zero per-seat vendor tax.",
            ],
          },
          {
            heading: "Three Rules for Successful Rollout",
            paragraphs: [
              "Map real operational exceptions before configuring software, migrate cleaned master catalogs and opening stock balances, and roll out department-by-department with concise hands-on training.",
            ],
          },
        ],
        faqs: [
          {
            question: "Should we launch every ERP module at once?",
            answer:
              "No. Phased go-lives — starting with CRM, sales, and inventory before layering manufacturing and finance — consistently yield far higher staff adoption.",
          },
          {
            question: "Can Odoo coexist with 1C for statutory tax reporting?",
            answer:
              "Yes. Running daily operations in Odoo while syncing statutory accounting entries with 1C is a well-tested pattern across Uzbekistan.",
          },
        ],
      },
    },
  },
  {
    slug: "chatgpt-ads-google-meta-growth",
    topicSlug: "paid-growth",
    updatedAt: "2026-12-08",
    locales: {
      uz: {
        title: "ChatGPT Ads, Google Ads, Meta Ads va SMM: yagona toʻliq voronka arxitekturasi",
        excerpt:
          "Reklama kanallarini alohida-alohida emas, bitta CRM atributsiyasi va oʻzaro kuchaytiruvchi tizim sifatida qanday qurish kerak.",
        answerSummary:
          "Eng barqaror lid oqimi kanallarni rollarga boʻlganda hosil boʻladi: Meta Ads va SMM talab va tanilish yaratadi, ChatGPT Ads + GEO/AEO tanlov bosqichida ishonch uygʻotadi, Google Ads esa tayyor xarid soʻrovini yopadi — barchasi esa yagona CRM va server atributsiyasida oʻlchanadi.",
        readingTime: "5 daqiqa",
        sections: [
          {
            heading: "Har bir kanalning voronkadagi aniq vazifasi",
            paragraphs: [
              "Meta Ads (Instagram/Facebook) va SMM auditoriyaga muammo va yechimni koʻrsatib, yangi talab uygʻotadi. Google Ads esa bugun sotib olishga tayyor mijozlarni aniq kalit soʻzlar orqali ushlaydi.",
              "ChatGPT Ads va GEO/AEO oʻrtadagi hal qiluvchi boʻgʻinni egallaydi: mijoz brendingizni Instagramʼda koʻrib, ChatGPT yoki Google AIʼdan «qaysi yechim yaxshiroq?» deb soʻraganda aynan siz koʻrinasiz.",
            ],
          },
          {
            heading: "Nega bitta CRM atributsiyasisiz byudjet yoʻqoladi",
            paragraphs: [
              "Reklama kabinetlari koʻpincha bir xil mijozni oʻz hisobiga yozib qoʻyadi. UTM standartlari, Meta CAPI, Google Enhanced Conversions va CRM oflayn bitim signallari ulangandagina qaysi kanal haqiqiy foyda keltirayotgani aniq koʻrinadi.",
            ],
          },
        ],
        faqs: [
          {
            question: "Kichik byudjet bilan qaysi kanaldan boshlagan maʼqul?",
            answer:
              "Agar xizmat/mahsulotingizga qidiruvda aniq talab boʻlsa — Google Ads + tezkor landing; vizual yoki ommaviy isteʼmol mahsuloti boʻlsa — Meta Ads + Telegram/Direct voronkasi eng tez natija beradi.",
          },
          {
            question: "Barcha reklama kanallarini bitta agentlik boshqarishining foydasi nimada?",
            answer:
              "Landing tezligi, kreativlar, CRM integratsiyasi va byudjet taqsimoti bitta masʼul jamoa qoʻlida boʻlib, pudratchilar oʻrtasidagi ayb agʻdarish yoʻqoladi.",
          },
        ],
      },
      ru: {
        title: "ChatGPT Ads, Google Ads, Meta Ads и SMM: единая архитектура привлечения",
        excerpt:
          "Как распределить роли между поисковой, таргетированной и AI-рекламой и связать их сквозной аналитикой в CRM.",
        answerSummary:
          "Предсказуемый поток заявок строится на разделении ролей каналов: Meta Ads и SMM формируют спрос и узнаваемость, ChatGPT Ads и GEO/AEO закрепляют бренд в этапе сравнения, а Google Ads перехватывает горячий поисковый запрос — при едином трекинге сделок в CRM.",
        readingTime: "5 мин",
        sections: [
          {
            heading: "Роль каждого канала в единой воронке",
            paragraphs: [
              "Meta Ads и системный SMM создают охват, прогревают аудиторию и формируют доверие через регулярный визуал и Reels. Google Ads снимает горячий коммерческий спрос по точным запросам.",
              "ChatGPT Ads вместе с GEO/AEO закрывает этап исследования: когда клиент после соцсетей спрашивает у нейросети, какое решение или агентство выбрать, бренд присутствует и в ответе, и в релевантном размещении.",
            ],
          },
          {
            heading: "Сквозная CRM-атрибуция вместо отчётов по кликам",
            paragraphs: [
              "Единые UTM-правила, Meta CAPI, Google Enhanced Conversions и передача закрытых сделок из CRM позволяют перераспределять бюджет по фактической выручке, а не по дешёвым нецелевым кликам.",
            ],
          },
        ],
        faqs: [
          {
            question: "С какого канала стартовать при ограниченном бюджете?",
            answer:
              "При сформированном поисковом спросе начинайте с Google Ads + целевой посадочной; для новых или визуальных продуктов быстрее работает связка Meta Ads + Telegram/Direct.",
          },
          {
            question: "Почему выгоднее вести разработку и рекламу в одном агентстве?",
            answer:
              "Мы одновременно контролируем скорость сайта, конверсию форм, трекинг, креативы и CRM — без потери времени на согласование разных подрядчиков.",
          },
        ],
      },
      en: {
        title: "ChatGPT Ads, Google Ads, Meta Ads & SMM: Full-Funnel Growth Architecture",
        excerpt:
          "How to assign clear funnel roles across Meta, Google, and conversational AI ads backed by unified CRM attribution.",
        answerSummary:
          "Predictable pipeline comes from orchestrating channels by buyer stage rather than running isolated ad accounts: Meta Ads & SMM build awareness and demand, ChatGPT Ads + GEO/AEO win vendor shortlisting, and Google Ads captures explicit buying intent — all judged inside one CRM attribution model.",
        readingTime: "5 min read",
        sections: [
          {
            heading: "Assigning Clear Funnel Roles to Each Channel",
            paragraphs: [
              "Meta Ads and design-led SMM generate demand and familiarize buyers with your craft. Google Ads harvests explicit commercial intent the moment a buyer searches.",
              "ChatGPT Ads paired with GEO/AEO bridges the middle of the funnel — ensuring your brand shows up while buyers actively ask AI assistants to compare providers.",
            ],
          },
          {
            heading: "One CRM Attribution Spine",
            paragraphs: [
              "Without unified UTM standards, Meta CAPI, Google Enhanced Conversions, and offline CRM deal feedback, platforms double-count credit. Feeding real qualified deals back into every ad engine compounds efficiency over time.",
            ],
          },
        ],
        faqs: [
          {
            question: "Which channel should we launch first on a lean budget?",
            answer:
              "If buyers already search for your category, start with Google Ads plus a fast dedicated landing page. For visual or new-category offers, Meta Ads paired with Direct/Telegram conversion launches fastest.",
          },
          {
            question: "Why unify web engineering, CRM, and paid media under one agency?",
            answer:
              "Landing speed, conversion forms, CAPI/GTM events, ad creative, and CRM tracking evolve together — eliminating multi-vendor handoff delays.",
          },
        ],
      },
    },
  },
];
