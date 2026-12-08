import type { Locale } from "../lib/i18n";

export interface UiCopy {
  siteTagline: string;
  skipToContent: string;
  nav: {
    services: string;
    work: string;
    process: string;
    insights: string;
    about: string;
    contact: string;
    startProject: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    h1: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    locationStamp: string;
    pauseMotion: string;
    playMotion: string;
    facts: Array<{ label: string; value: string }>;
  };
  home: {
    servicesEyebrow: string;
    servicesHeading: string;
    servicesLead: string;
    allPillars: string;
    exploreService: string;
    viewAllServices: string;
    workEyebrow: string;
    workHeading: string;
    workLead: string;
    viewCase: string;
    viewAllWork: string;
    processEyebrow: string;
    processHeading: string;
    processLead: string;
    insightsEyebrow: string;
    insightsHeading: string;
    insightsLead: string;
    readGuide: string;
    faqEyebrow: string;
    faqHeading: string;
    briefEyebrow: string;
    briefHeading: string;
    briefLead: string;
    faqs: Array<{ question: string; answer: string }>;
  };
  processSteps: Array<{
    number: string;
    phase: string;
    title: string;
    summary: string;
    outputs: string[];
  }>;
  serviceDetail: {
    breadcrumbHome: string;
    breadcrumbServices: string;
    answerLabel: string;
    timelineLabel: string;
    engagementLabel: string;
    stackLabel: string;
    deliverablesHeading: string;
    comparisonHeading: string;
    comparisonColCriterion: string;
    comparisonColTypical: string;
    comparisonColAidesign: string;
    processHeading: string;
    faqHeading: string;
    relatedHeading: string;
    ctaHeading: string;
    ctaLead: string;
    ctaButton: string;
    updatedPrefix: string;
  };
  workPage: {
    eyebrow: string;
    h1: string;
    lead: string;
    liveLink: string;
    clientLabel: string;
    industryLabel: string;
    scopeLabel: string;
    challengeHeading: string;
    solutionHeading: string;
    deliverablesHeading: string;
    backToWork: string;
  };
  aboutPage: {
    eyebrow: string;
    h1: string;
    lead: string;
    missionHeading: string;
    missionBody: string[];
    leadershipHeading: string;
    leadershipBio: string;
    andijanHeading: string;
    andijanBody: string;
    principlesHeading: string;
    principles: Array<{ code: string; title: string; body: string }>;
  };
  insightsPage: {
    eyebrow: string;
    h1: string;
    lead: string;
    authorPrefix: string;
    updatedPrefix: string;
    backToInsights: string;
    faqHeading: string;
  };
  contactPage: {
    eyebrow: string;
    h1: string;
    lead: string;
    directHeading: string;
    officeLabel: string;
    phoneLabel: string;
    emailLabel: string;
    telegramLabel: string;
    bookingLabel: string;
    bookCall: string;
  };
  wizard: {
    step1Label: string;
    step2Label: string;
    step3Label: string;
    selectServicesPrompt: string;
    budgetLabel: string;
    timelineLabel: string;
    nameLabel: string;
    nameHint: string;
    companyLabel: string;
    emailLabel: string;
    emailHint: string;
    phoneLabel: string;
    phoneHint: string;
    messageLabel: string;
    messageHint: string;
    backBtn: string;
    nextBtn: string;
    submitBtn: string;
    submittingBtn: string;
    successTitle: string;
    successBody: string;
    openTelegram: string;
    bookCall: string;
    resetBtn: string;
    privacyNote: string;
    budgets: string[];
    timelines: string[];
    errors: {
      services: string;
      fullName: string;
      email: string;
      phone: string;
      message: string;
      generic: string;
    };
  };
  privacyPage: {
    eyebrow: string;
    h1: string;
    updated: string;
    intro: string;
    sections: Array<{ title: string; body: string }>;
  };
  footer: {
    statement: string;
    navigationTitle: string;
    servicesTitle: string;
    contactTitle: string;
    privacyLink: string;
    machineReadable: string;
    copyright: string;
  };
  notFound: {
    code: string;
    title: string;
    body: string;
    cta: string;
  };
}

export const UI_COPY: Record<Locale, UiCopy> = {
  uz: {
    siteTagline: "Andijondagi toʻliq siklli IT, Odoo ERP, AI va SEO/GEO/AEO agentligi",
    skipToContent: "Asosiy kontentga oʻtish",
    nav: {
      services: "Xizmatlar",
      work: "Loyihalar",
      process: "Jarayon",
      insights: "Tahlillar",
      about: "Agentlik",
      contact: "Aloqa",
      startProject: "Loyiha boshlash",
      openMenu: "Menyuni ochish",
      closeMenu: "Menyuni yopish",
      languageLabel: "Tilni tanlash",
    },
    hero: {
      eyebrow: "ANDIJON, OʻZBEKISTON · 40.7821° N, 72.3442° E",
      h1: "Biznes uchun veb-tizimlar, Odoo ERP, mobil ilovalar va AI oʻsish infratuzilmasi",
      lead: "AIdesign — Andijonda joylashgan toʻliq siklli IT agentligi. Biz korporativ saytlar, SaaS va mobil ilovalar, Odoo hamda CRM/ERP tizimlari, SEO/GEO/AEO va pullik oʻsish kanallarini yagona muhandislik standartida quramiz.",
      primaryCta: "Loyiha brifini yuborish",
      secondaryCta: "Xizmatlarni koʻrish",
      locationStamp: "Bepayon koʻchasi, 14 · Andijon · Oʻzbekiston & Global",
      pauseMotion: "Fon animatsiyasini toʻxtatish",
      playMotion: "Fon animatsiyasini yoqish",
      facts: [
        { label: "Xizmat yoʻnalishlari", value: "12 ta · 4 ustun" },
        { label: "Ishchi tillar", value: "UZ · RU · EN" },
        { label: "Xalqaro keyslar", value: "5 ta real loyiha" },
        { label: "Bosh ofis", value: "Andijon, Oʻzbekiston" },
      ],
    },
    home: {
      servicesEyebrow: "01 / XIZMATLAR KATALOGI",
      servicesHeading: "Injiniring, korporativ tizimlar, dizayn va oʻsish bitta jamoa qoʻlida",
      servicesLead:
        "Har bir yoʻnalish alohida arxitektura, aniq natijalar va Google, Yandex hamda AI qidiruv tizimlariga mos texnik standart bilan bajariladi.",
      allPillars: "Barchasi (12)",
      exploreService: "Batafsil koʻrish",
      viewAllServices: "Barcha 12 xizmatni ochish",
      workEyebrow: "02 / TASDIQLANGAN LOYIHALAR",
      workHeading: "Xalqaro va mintaqaviy mahsulotlar uchun bajarilgan ishlar",
      workLead:
        "Dubay koʻchmas mulk platformasi, korporativ AI yechimlari, lyuks katamaranlar, tokenlashtirilgan sanʼat va yirik logistika tarmogʻi uchun veb-dizayn va ishlab chiqish.",
      viewCase: "Keysni ochish",
      viewAllWork: "Barcha loyihalar",
      processEyebrow: "03 / ISH JARAYONI",
      processHeading: "Tahlildan ishga tushirishgacha shaffof muhandislik sikli",
      processLead:
        "Biz taxminiy maketlar emas, biznes koʻrsatkichlariga bogʻlangan ishchi tizimlar va oʻlchanadigan oʻsish infratuzilmasini topshiramiz.",
      insightsEyebrow: "04 / TAHLILLAR VA QOʻLLANMALAR",
      insightsHeading: "SEO/GEO/AEO, Odoo ERP va zamonaviy reklama boʻyicha amaliy qoʻllanmalar",
      insightsLead:
        "Oʻzbekiston bozori va xalqaro raqamli mahsulotlar uchun texnik qarorlar qabul qilishda yordam beruvchi ochiq materiallar.",
      readGuide: "Qoʻllanmani oʻqish",
      faqEyebrow: "05 / KOʻP SOʻRALADIGAN SAVOLLAR",
      faqHeading: "Hamkorlik, muddatlar va texnik yondashuv boʻyicha aniq javoblar",
      briefEyebrow: "06 / LOYIHA BRIFI",
      briefHeading: "Loyihangizni muhokama qilamiz",
      briefLead:
        "Kerakli xizmatlarni belgilang va qisqa izoh qoldiring — jamoamiz Telegram yoki qoʻngʻiroq orqali aniq reja bilan bogʻlanadi.",
      faqs: [
        {
          question: "AIdesign qaysi hududlardagi kompaniyalar bilan ishlaydi?",
          answer:
            "Asosiy ofisimiz Andijon shahrida (Bepayon koʻchasi, 14) joylashgan. Biz Andijon, Fargʻona vodiysi, Toshkent va butun Oʻzbekiston boʻylab kompaniyalar, shuningdek BAA, Yevropa va MDH davlatlaridagi startaplar bilan masofaviy va oflayn formatda ishlaymiz.",
        },
        {
          question: "Odoo ERP va individual CRM/ERP joriy etish qancha vaqt oladi?",
          answer:
            "Odoo bazaviy modullari (savdo, ombor, CRM, moliya) odatda 4–8 haftada ishga tushiriladi. Koʻp filialli ishlab chiqarish, Telegram/1C/toʻlov integratsiyalari va individual ERP arxitekturasi loyiha koʻlamiga qarab 8–16 hafta davom etadi.",
        },
        {
          question: "SEO, GEO va AEO oʻrtasidagi farq nimada?",
          answer:
            "SEO saytingizni Google va Yandex qidiruv natijalarida yuqoriga olib chiqadi. GEO (Generative Engine Optimization) va AEO (Answer Engine Optimization) esa brendingiz va xizmatlaringizni ChatGPT, Perplexity, Gemini hamda Google AI Overviews javoblarida manba sifatida iqtibos qilinishiga tayyorlaydi.",
        },
        {
          question: "Loyiha narxi qanday hisoblanadi?",
          answer:
            "Har bir tizim biznes jarayonlari va texnik talablarga qarab alohida baholanadi. Qisqa brif yoki bepul konsultatsiyadan soʻng biz aniq bosqichlar, muddatlar va qatʼiy smeta taqdim etamiz.",
        },
      ],
    },
    processSteps: [
      {
        number: "01",
        phase: "AUDIT VA ARXITEKTURA",
        title: "Biznes jarayonlari, bozor va texnik talablar tahlili",
        summary:
          "Maqsadli auditoriya, mavjud IT tizimlar, raqobatchilar hamda qidiruv va konversiya nuqtalarini oʻrganib, aniq texnik topshiriq tuzamiz.",
        outputs: ["Texnik arxitektura", "KPI va muddat xaritasi", "SEO/GEO tuzilma rejasi"],
      },
      {
        number: "02",
        phase: "DIZAYN VA PROTOTIPLASH",
        title: "Strategik UX/UI, dizayn tizimi va foydalanuvchi oqimlari",
        summary:
          "Figmaʼda komponentlar kutubxonasi, mobil va desktop prototiplar hamda 3 tildagi kontent ierarxiyasini tasdiqlaymiz.",
        outputs: ["Dizayn tizimi", "Interaktiv prototip", "Kontent va schema spetsifikatsiyasi"],
      },
      {
        number: "03",
        phase: "ISHLAB CHIQISH VA INTEGRATSIYA",
        title: "Toza kod, Odoo/CRM/ERP sozlash va API ulanishlari",
        summary:
          "Veb-sayt, mobil ilova, Telegram bot yoki ERP modullarini bosqichma-bosqich ishlab chiqib, toʻlov, ombor va analitika tizimlariga ulaymiz.",
        outputs: ["Staging muhiti", "Avtomatlashtirilgan testlar", "Core Web Vitals optimizatsiyasi"],
      },
      {
        number: "04",
        phase: "ISHGA TUSHIRISH VA OʻSISH",
        title: "SEO/GEO/AEO indeksatsiya, pullik reklama va qoʻllab-quvvatlash",
        summary:
          "Loyihani ishga tushiramiz, Google/Yandex/AI krawlerlar uchun tekshiramiz hamda ChatGPT Ads, Google Ads, Meta Ads va SMM orqali barqaror lid oqimini yoʻlga qoʻyamiz.",
        outputs: ["Production deploy", "Analitika va reklama ishga tushishi", "Jamoa oʻqitish va SLA"],
      },
    ],
    serviceDetail: {
      breadcrumbHome: "Bosh sahifa",
      breadcrumbServices: "Xizmatlar",
      answerLabel: "Qisqa taʼrif va natija",
      timelineLabel: "Oʻrtacha muddat",
      engagementLabel: "Hamkorlik modeli",
      stackLabel: "Asosiy texnologiyalar",
      deliverablesHeading: "Loyiha doirasida nimalar topshiriladi",
      comparisonHeading: "Oddiy yondashuv va AIdesign standarti",
      comparisonColCriterion: "Mezon",
      comparisonColTypical: "Standart pudratchi",
      comparisonColAidesign: "AIdesign muhandisligi",
      processHeading: "Bajarish bosqichlari",
      faqHeading: "Koʻp soʻraladigan savollar",
      relatedHeading: "Boshqa xizmat yoʻnalishlari",
      ctaHeading: "Ushbu yoʻnalish boʻyicha loyihangiz bormi?",
      ctaLead: "Qisqa brif qoldiring — 24 soat ichida texnik taklif va dastlabki muddatlarni yuboramiz.",
      ctaButton: "Loyihani muhokama qilish",
      updatedPrefix: "Yangilangan sana:",
    },
    workPage: {
      eyebrow: "PORTFOLIO / REAL LOYIHALAR",
      h1: "Tasdiqlangan loyihalar va raqamli mahsulotlar",
      lead: "Har bir keysda faqat biz amalda bajargan veb-dizayn, UX/UI va ishlab chiqish ishlari koʻrsatilgan.",
      liveLink: "Jonli saytni ochish",
      clientLabel: "Mijoz / Mahsulot",
      industryLabel: "Soha",
      scopeLabel: "Bajarilgan ishlar",
      challengeHeading: "Vazifa va kontekst",
      solutionHeading: "Bajarilgan yechim",
      deliverablesHeading: "Topshirilgan natijalar",
      backToWork: "Barcha loyihalarga qaytish",
    },
    aboutPage: {
      eyebrow: "AGENTLIK HAQIDA / ANDIJON",
      h1: "Andijonda yaratilgan, xalqaro standartda ishlaydigan IT agentligi",
      lead: "AIdesign — dizayn arxitekturasi, dasturiy muhandislik, Odoo/ERP avtomatizatsiyasi va zamonaviy SEO/GEO/AEO marketingini birlashtiruvchi raqamli hamkor.",
      missionHeading: "Nega bizneslar AIdesignʼni tanlaydi",
      missionBody: [
        "Koʻplab kompaniyalar veb-sayt uchun bir studiya, Odoo yoki CRM uchun boshqa pudratchi, reklama va SEO uchun uchinchi agentlik bilan ishlashga majbur boʻladi. Natijada tizimlar bir-biri bilan ulanmaydi va marketing byudjeti samarasiz sarflanadi.",
        "AIdesign bu uzilishni bartaraf etadi: biz brend va interfeysdan tortib veb/mobil dasturlash, Odoo ERP, Telegram botlar, AI avtomatizatsiya hamda Google, Yandex, ChatGPT va Meta kanallaridagi oʻsishgacha yagona arxitektura ostida quramiz.",
      ],
      leadershipHeading: "Rahbariyat",
      leadershipBio:
        "AIdesign asoschisi Baxtiyorjon Sobirjonov — Webflow sertifikatlangan mutaxassis, brend strateg va raqamli mahsulot arxitektori. U xalqaro AI startaplar, BAA koʻchmas mulk platformalari, Yevropa lyuks brendlari va yirik logistika loyihalari tajribasini Andijon hamda Oʻzbekiston bizneslarini raqamlashtirishga yoʻnaltiradi.",
      andijanHeading: "Andijon ofisi va mintaqaviy qamrov",
      andijanBody:
        "Ofisimiz Andijon shahri, Bepayon koʻchasi 14-uyda (Sogʻlom Turmush MFY, Yoshlar texnoparki va Bobur Arena yaqinida) joylashgan. Fargʻona vodiysi va Toshkentdagi korxonalar bilan shaxsan uchrashib, xalqaro mijozlar bilan esa onlayn sprintlarda ishlaymiz.",
      principlesHeading: "Muhandislik tamoyillarimiz",
      principles: [
        {
          code: "01",
          title: "Shablonsiz arxitektura",
          body: "Har bir loyiha biznes model, yuklama va qidiruv talablariga mos ravishda noldan loyihalanadi.",
        },
        {
          code: "02",
          title: "Tezlik va indekslanuvchanlik",
          body: "Server tomonida tayyorlangan HTML, toza strukturali maʼlumotlar (JSON-LD) va yuqori Core Web Vitals standart sifatida kiritiladi.",
        },
        {
          code: "03",
          title: "Halol faktlar va oʻlchanadigan oʻsish",
          body: "Biz sunʼiy raqamlar emas, aniq analitika, CRM voronka va real savdo natijalariga tayanamiz.",
        },
      ],
    },
    insightsPage: {
      eyebrow: "BILIMLAR BAZASI / SEO · ERP · ADS",
      h1: "Oʻzbekiston bizneslari uchun texnik qoʻllanmalar",
      lead: "Qidiruv tizimlari, AI javoblarda koʻrinish, Odoo ERP tanlash va pullik reklama arxitekturasi boʻyicha amaliy tahlillar.",
      authorPrefix: "Muallif:",
      updatedPrefix: "Yangilangan:",
      backToInsights: "Barcha tahlillarga qaytish",
      faqHeading: "Mavzu boʻyicha savollar",
    },
    contactPage: {
      eyebrow: "ALOQA / BEPUL MASLAHAT",
      h1: "Loyihangizni boshlaylik",
      lead: "Qisqa brif toʻldiring yoki Telegram, telefon yoxud Cal.com orqali toʻgʻridan-toʻgʻri bogʻlaning.",
      directHeading: "Toʻgʻridan-toʻgʻri kanallar",
      officeLabel: "Ofis manzili",
      phoneLabel: "Telefon",
      emailLabel: "Elektron pochta",
      telegramLabel: "Telegram",
      bookingLabel: "Video uchrashuv",
      bookCall: "Cal.com orqali vaqt band qilish",
    },
    wizard: {
      step1Label: "01 · Xizmatlar",
      step2Label: "02 · Koʻlam",
      step3Label: "03 · Aloqa",
      selectServicesPrompt: "Qaysi xizmatlar sizga kerak? (kamida bittasini tanlang)",
      budgetLabel: "Taxminiy byudjet",
      timelineLabel: "Kutilayotgan muddat",
      nameLabel: "Ismingiz",
      nameHint: "Masalan: Azizbek Karimov",
      companyLabel: "Kompaniya yoki loyiha nomi (ixtiyoriy)",
      emailLabel: "Email manzil",
      emailHint: "Masalan: ism@kompaniya.uz",
      phoneLabel: "Telefon raqami",
      phoneHint: "Masalan: +998 90 123 45 67",
      messageLabel: "Loyiha haqida qisqacha",
      messageHint: "Asosiy maqsad, mavjud sayt yoki tizim haqida 1–3 jumla yozing",
      backBtn: "Orqaga",
      nextBtn: "Davom etish",
      submitBtn: "Brifni yuborish",
      submittingBtn: "Yuborilmoqda...",
      successTitle: "Soʻrovingiz qabul qilindi",
      successBody:
        "Rahmat! Maʼlumotlaringiz qayd etildi. Tezroq muhokama qilish uchun tayyor xabar bilan Telegramʼga oʻtishingiz yoki video uchrashuv band qilishingiz mumkin.",
      openTelegram: "Telegramʼda davom ettirish",
      bookCall: "Uchrashuv band qilish",
      resetBtn: "Yangi brif yuborish",
      privacyNote: "Yuborish orqali Oʻzbekiston OʻRQ-547 qonuniga muvofiq maxfiylik siyosatiga rozilik bildirasiz.",
      budgets: ["$1 500 gacha", "$1 500 – $5 000", "$5 000 – $15 000", "$15 000+", "Maslahatda aniqlaymiz"],
      timelines: ["Zudlik bilan (2–4 hafta)", "1–2 oy", "3–6 oy", "Doimiy hamkorlik"],
      errors: {
        services: "Iltimos, kamida bitta xizmatni tanlang.",
        fullName: "Iltimos, ismingizni kiriting (kamida 2 belgi).",
        email: "Iltimos, toʻgʻri email manzilini kiriting (masalan: ism@kompaniya.uz).",
        phone: "Iltimos, toʻgʻri telefon raqamini kiriting (masalan: +998 90 123 45 67).",
        message: "Iltimos, loyiha haqida qisqacha izoh yozing (10–2000 belgi).",
        generic: "Yuborishda texnik xatolik yuz berdi. Iltimos, qayta urinib koʻring yoki Telegram orqali yozing.",
      },
    },
    privacyPage: {
      eyebrow: "HUQUQIY MAʼLUMOT / OʻRQ-547",
      h1: "Shaxsiy maʼlumotlarni qayta ishlash va maxfiylik siyosati",
      updated: "Oxirgi yangilanish: 2026-yil 8-dekabr",
      intro:
        "Ushbu maxfiylik siyosati aidesign.uz veb-sayti foydalanuvchilarining shaxsiy maʼlumotlarini Oʻzbekiston Respublikasining «Shaxsga doir maʼlumotlar toʻgʻrisida»gi OʻRQ-547-son Qonuni talablariga muvofiq yigʻish, saqlash va qayta ishlash tartibini belgilaydi.",
      sections: [
        {
          title: "1. Maʼlumotlar operatori",
          body: "Operator: AIdesign / Baxtiyorjon Sobirjonov. Manzil: Andijon shahri, Bepayon koʻchasi, 14, 170100, Oʻzbekiston. Aloqa: baxtiyorjonsobirjonov@gmail.com, +998 88 900 02 03.",
        },
        {
          title: "2. Yigʻiladigan maʼlumotlar tarkibi",
          body: "Aloqa va loyiha brifi formalari orqali foydalanuvchi ixtiyoriy ravishda taqdim etgan ism, kompaniya nomi, telefon raqami, Telegram foydalanuvchi nomi yoki email, tanlangan xizmatlar va loyiha tavsifi qayta ishlanadi.",
        },
        {
          title: "3. Qayta ishlash maqsadi",
          body: "Maʼlumotlar faqat foydalanuvchi soʻroviga javob berish, tijorat taklifi tayyorlash, konsultatsiya belgilash va shartnoma majburiyatlarini bajarish uchun qoʻllaniladi. Maʼlumotlar uchinchi shaxslarga sotilmaydi.",
        },
        {
          title: "4. Saqlash, himoya va foydalanuvchi huquqlari",
          body: "Maʼlumotlar shifrlangan ulanish (HTTPS) orqali uzatiladi va ruxsatsiz kirishdan himoyalangan server muhitida saqlanadi. OʻRQ-547 qonuniga binoan siz istalgan vaqtda oʻz maʼlumotlaringizni koʻrish, yangilash yoki oʻchirishni baxtiyorjonsobirjonov@gmail.com manziliga murojaat qilib talab qilishingiz mumkin.",
        },
      ],
    },
    footer: {
      statement: "Andijondan turib global standartdagi raqamli tizimlar va oʻsish infratuzilmasini quramiz.",
      navigationTitle: "Boʻlimlar",
      servicesTitle: "Asosiy yoʻnalishlar",
      contactTitle: "Andijon ofisi va aloqa",
      privacyLink: "Maxfiylik siyosati (OʻRQ-547)",
      machineReadable: "AI / Agent fayllari:",
      copyright: "AIdesign / Baxtiyorjon Sobirjonov. Barcha huquqlar himoyalangan.",
    },
    notFound: {
      code: "404",
      title: "Sahifa topilmadi",
      body: "Siz qidirgan sahifa koʻchirilgan yoki mavjud emas. Asosiy sahifaga yoki xizmatlar katalogiga qaytishingiz mumkin.",
      cta: "Bosh sahifaga qaytish",
    },
  },
  ru: {
    siteTagline: "IT-агентство полного цикла в Андижане: веб, мобильные приложения, Odoo ERP, ИИ и SEO/GEO/AEO",
    skipToContent: "Перейти к основному содержимому",
    nav: {
      services: "Услуги",
      work: "Проекты",
      process: "Процесс",
      insights: "Гайды",
      about: "Агентство",
      contact: "Контакты",
      startProject: "Обсудить проект",
      openMenu: "Открыть меню",
      closeMenu: "Закрыть меню",
      languageLabel: "Выбор языка",
    },
    hero: {
      eyebrow: "АНДИЖАН, УЗБЕКИСТАН · 40.7821° N, 72.3442° E",
      h1: "Веб-системы, Odoo ERP, мобильные приложения и AI-маркетинг для роста бизнеса",
      lead: "AIdesign — IT-агентство полного цикла в Андижане. Проектируем и разрабатываем сайты, SaaS и мобильные приложения, внедряем Odoo и CRM/ERP, строим SEO/GEO/AEO и платные каналы привлечения в единой инженерной архитектуре.",
      primaryCta: "Заполнить бриф",
      secondaryCta: "Смотреть услуги",
      locationStamp: "ул. Бепайон, 14 · Андижан · Узбекистан и мир",
      pauseMotion: "Пауза фоновой анимации",
      playMotion: "Запустить фоновую анимацию",
      facts: [
        { label: "Направления услуг", value: "12 услуг · 4 блока" },
        { label: "Языки работы", value: "UZ · RU · EN" },
        { label: "Международные кейсы", value: "5 реальных проектов" },
        { label: "Локация офиса", value: "Андижан, Узбекистан" },
      ],
    },
    home: {
      servicesEyebrow: "01 / КАТАЛОГ УСЛУГ",
      servicesHeading: "Разработка, корпоративные системы, дизайн и рост в одних руках",
      servicesLead:
        "Каждое направление строится с чистой архитектурой, прозрачными этапами и технической готовностью под Google, Яндекс и AI-поиск.",
      allPillars: "Все услуги (12)",
      exploreService: "Подробнее об услуге",
      viewAllServices: "Открыть все 12 услуг",
      workEyebrow: "02 / РЕАЛИЗОВАННЫЕ ПРОЕКТЫ",
      workHeading: "Опыт создания цифровых продуктов для международных и региональных компаний",
      workLead:
        "Веб-дизайн и разработка для AI-платформы недвижимости в Дубае, корпоративного AI-сервиса, люксовых катамаранов, RWA-платформы и крупной логистической сети.",
      viewCase: "Открыть кейс",
      viewAllWork: "Все проекты",
      processEyebrow: "03 / ПРОЦЕСС РАБОТЫ",
      processHeading: "Прозрачный инженерный цикл от аудита до масштабирования",
      processLead:
        "Мы сдаём не разрозненные макеты, а готовые цифровые системы и измеримую инфраструктуру привлечения клиентов.",
      insightsEyebrow: "04 / ЭКСПЕРТНЫЕ ГАЙДЫ",
      insightsHeading: "Практические материалы по SEO/GEO/AEO, Odoo ERP и рекламе нового поколения",
      insightsLead:
        "Структурированные руководства для собственников бизнеса и технических руководителей в Узбекистане и СНГ.",
      readGuide: "Читать гайд",
      faqEyebrow: "05 / ЧАСТЫЕ ВОПРОСЫ",
      faqHeading: "Прямые ответы о сроках, бюджете и формате работы",
      briefEyebrow: "06 / БРИФ ПРОЕКТА",
      briefHeading: "Расскажите о задаче — подготовим план реализации",
      briefLead:
        "Отметьте нужные услуги и оставьте контакт: вернёмся с архитектурным предложением, сроками и сметой.",
      faqs: [
        {
          question: "С какими регионами работает агентство AIdesign?",
          answer:
            "Наш офис находится в Андижане (ул. Бепайон, 14). Мы работаем с компаниями Андижана, Ферганской долины, Ташкента и всего Узбекистана, а также ведём проекты для клиентов из ОАЭ, Европы и СНГ.",
        },
        {
          question: "Сколько занимает внедрение Odoo ERP или кастомной CRM/ERP?",
          answer:
            "Базовый контур Odoo (CRM, продажи, склад, финансы) запускается за 4–8 недель. Комплексная автоматизация производства, интеграция с 1С, платёжными шлюзами и Telegram-ботами занимает 8–16 недель.",
        },
        {
          question: "В чём разница между SEO, GEO и AEO?",
          answer:
            "SEO отвечает за позиции в Google и Яндексе. GEO (Generative Engine Optimization) и AEO (Answer Engine Optimization) структурируют сайт, сущности и контент так, чтобы ChatGPT, Perplexity, Gemini и Google AI Overviews цитировали и рекомендовали вашу компанию.",
        },
        {
          question: "Как формируется стоимость проекта?",
          answer:
            "Стоимость рассчитывается по объёму задач, числу интеграций и срокам. После короткого брифа или бесплатной консультации мы фиксируем этапы, состав работ и бюджет.",
        },
      ],
    },
    processSteps: [
      {
        number: "01",
        phase: "АУДИТ И АРХИТЕКТУРА",
        title: "Исследование бизнес-процессов, рынка и технических требований",
        summary:
          "Разбираем продукт, целевую аудиторию, текущие IT-системы, конкурентов и семантику поиска, чтобы зафиксировать чёткий план.",
        outputs: ["Техническая архитектура", "План этапов и KPI", "Семантика SEO/GEO/AEO"],
      },
      {
        number: "02",
        phase: "ДИЗАЙН И ПРОТОТИПЫ",
        title: "Бренд-система, UX/UI и пользовательские сценарии",
        summary:
          "Создаём дизайн-систему в Figma, адаптивные макеты для десктопа и мобильных, а также структуру контента на нужных языках.",
        outputs: ["UI-кит и дизайн-система", "Интерактивные прототипы", "Спецификация данных и JSON-LD"],
      },
      {
        number: "03",
        phase: "РАЗРАБОТКА И ИНТЕГРАЦИИ",
        title: "Чистый код, настройка Odoo/CRM/ERP и подключение API",
        summary:
          "Собираем веб-платформу, мобильное приложение, Telegram-бота или ERP-модули, подключаем аналитику, платежи и автоматизацию.",
        outputs: ["Staging-стенд", "Автотесты и проверка нагрузки", "Оптимизация Core Web Vitals"],
      },
      {
        number: "04",
        phase: "ЗАПУСК И РОСТ",
        title: "Индексация в Google/Яндекс/AI, запуск рекламы и поддержка",
        summary:
          "Выводим проект в продакшн, проверяем индексацию и запускаем ChatGPT Ads, Google Ads, Meta Ads и SMM с прозрачной сквозной аналитикой.",
        outputs: ["Релиз в production", "Запуск рекламных кампаний", "Обучение команды и поддержка"],
      },
    ],
    serviceDetail: {
      breadcrumbHome: "Главная",
      breadcrumbServices: "Услуги",
      answerLabel: "Коротко о решении",
      timelineLabel: "Типовые сроки",
      engagementLabel: "Формат работы",
      stackLabel: "Технологический стек",
      deliverablesHeading: "Что входит в результат",
      comparisonHeading: "Типовой подход vs стандарт AIdesign",
      comparisonColCriterion: "Критерий",
      comparisonColTypical: "Обычный подрядчик",
      comparisonColAidesign: "Инженерия AIdesign",
      processHeading: "Этапы реализации",
      faqHeading: "Частые вопросы",
      relatedHeading: "Смежные услуги агентства",
      ctaHeading: "Планируете запуск по этому направлению?",
      ctaLead: "Отправьте бриф — вернёмся в течение 24 часов с оценкой сроков и планом архитектуры.",
      ctaButton: "Обсудить задачу",
      updatedPrefix: "Обновлено:",
    },
    workPage: {
      eyebrow: "ПОРТФОЛИО / ПРОЕКТЫ",
      h1: "Реализованные веб-продукты и цифровые платформы",
      lead: "В каждом кейсе указан фактический объём выполненных работ по дизайну, UX/UI и веб-разработке.",
      liveLink: "Открыть живой сайт",
      clientLabel: "Клиент / Продукт",
      industryLabel: "Отрасль",
      scopeLabel: "Роль AIdesign",
      challengeHeading: "Задача и контекст",
      solutionHeading: "Реализация",
      deliverablesHeading: "Результаты работы",
      backToWork: "Ко всем проектам",
    },
    aboutPage: {
      eyebrow: "ОБ АГЕНТСТВЕ / АНДИЖАН",
      h1: "IT-агентство из Андижана с международным инженерным стандартом",
      lead: "AIdesign объединяет продуктовую разработку, внедрение Odoo и CRM/ERP, бренд-дизайн и современное SEO/GEO/AEO продвижение в одной команде.",
      missionHeading: "Почему компании работают с AIdesign",
      missionBody: [
        "Частая проблема растущего бизнеса — разрыв между подрядчиками: сайт делает одна студия, Odoo или CRM внедряет другая, а рекламу ведёт третья. В итоге лиды теряются, а системы не обмениваются данными.",
        "Мы закрываем весь цифровой контур в единой архитектуре: от бренд-стратегии и UX/UI до веб- и мобильной разработки, Odoo ERP, Telegram-ботов, ИИ-автоматизации и системного трафика из Google, Яндекса, ChatGPT и Meta.",
      ],
      leadershipHeading: "Руководство",
      leadershipBio:
        "Основатель AIdesign Бахтиёржон Собиржонов — сертифицированный специалист Webflow, бренд-стратег и цифровой архитектор с опытом работы над международными AI-стартапами, PropTech-платформами в Дубае, европейскими премиальными брендами и крупными логистическими проектами.",
      andijanHeading: "Офис в Андижане и география проектов",
      andijanBody:
        "Наш офис расположен в Андижане по адресу ул. Бепайон, 14 (СГМ «Соглом Турмуш», рядом с Молодёжным технопарком и Bobur Arena). Проводим очные встречи по Ферганской долине и Ташкенту и работаем онлайн с клиентами по всему миру.",
      principlesHeading: "Принципы инженерии",
      principles: [
        {
          code: "01",
          title: "Без шаблонов и костылей",
          body: "Проектируем структуру, базу данных и интерфейс под конкретную экономику и процессы клиента.",
        },
        {
          code: "02",
          title: "Скорость и читаемость для поиска и ИИ",
          body: "Серверный HTML, чистая разметка JSON-LD и высокие показатели Core Web Vitals закладываются с первого коммита.",
        },
        {
          code: "03",
          title: "Честные данные и измеримый рост",
          body: "Опираемся на реальную сквозную аналитику, воронку CRM и проверяемые показатели вместо рекламных обещаний.",
        },
      ],
    },
    insightsPage: {
      eyebrow: "БАЗА ЗНАНИЙ / SEO · ERP · ADS",
      h1: "Инженерные гайды для бизнеса в Узбекистане",
      lead: "Практические разборы по SEO/GEO/AEO, выбору между Odoo и кастомной ERP, а также построению связки ChatGPT Ads, Google Ads и Meta Ads.",
      authorPrefix: "Автор:",
      updatedPrefix: "Обновлено:",
      backToInsights: "Все гайды",
      faqHeading: "Вопросы по теме",
    },
    contactPage: {
      eyebrow: "КОНТАКТЫ / КОНСУЛЬТАЦИЯ",
      h1: "Обсудим ваш проект",
      lead: "Заполните короткий бриф или свяжитесь напрямую в Telegram, по телефону или через Cal.com.",
      directHeading: "Прямые каналы связи",
      officeLabel: "Адрес офиса",
      phoneLabel: "Телефон",
      emailLabel: "Электронная почта",
      telegramLabel: "Telegram",
      bookingLabel: "Видеозвонок",
      bookCall: "Выбрать слот в Cal.com",
    },
    wizard: {
      step1Label: "01 · Услуги",
      step2Label: "02 · Параметры",
      step3Label: "03 · Контакт",
      selectServicesPrompt: "Какие услуги вам нужны? (выберите минимум одну)",
      budgetLabel: "Ориентировочный бюджет",
      timelineLabel: "Желаемые сроки",
      nameLabel: "Ваше имя",
      nameHint: "Например: Азизбек Каримов",
      companyLabel: "Компания или проект (необязательно)",
      emailLabel: "Email",
      emailHint: "Например: name@company.uz",
      phoneLabel: "Номер телефона",
      phoneHint: "Например: +998 90 123 45 67",
      messageLabel: "Коротко о задаче",
      messageHint: "Опишите цель, текущий сайт или процессы в 1–3 предложениях",
      backBtn: "Назад",
      nextBtn: "Далее",
      submitBtn: "Отправить бриф",
      submittingBtn: "Отправляем...",
      successTitle: "Заявка получена",
      successBody:
        "Спасибо! Мы зафиксировали ваш бриф. Для быстрого старта можете сразу перейти в Telegram с готовым текстом заявки или забронировать видеозвонок.",
      openTelegram: "Продолжить в Telegram",
      bookCall: "Забронировать звонок",
      resetBtn: "Отправить новый бриф",
      privacyNote: "Отправляя форму, вы соглашаетесь с политикой конфиденциальности по Закону РУз № ЗРУ-547.",
      budgets: ["До $1 500", "$1 500 – $5 000", "$5 000 – $15 000", "$15 000+", "Определим на звонке"],
      timelines: ["Срочно (2–4 недели)", "1–2 месяца", "3–6 месяцев", "Долгосрочная поддержка"],
      errors: {
        services: "Выберите минимум одну услугу.",
        fullName: "Введите ваше имя (минимум 2 символа).",
        email: "Введите корректный email (например: name@company.uz).",
        phone: "Введите корректный номер телефона (например: +998 90 123 45 67).",
        message: "Добавьте краткое описание задачи (от 10 до 2000 символов).",
        generic: "Не удалось отправить форму. Повторите попытку или напишите напрямую в Telegram.",
      },
    },
    privacyPage: {
      eyebrow: "ПРАВОВАЯ ИНФОРМАЦИЯ / ЗРУ-547",
      h1: "Политика обработки и защиты персональных данных",
      updated: "Последнее обновление: 8 декабря 2026 г.",
      intro:
        "Настоящая политика определяет порядок сбора, хранения и обработки персональных данных пользователей сайта aidesign.uz в соответствии с Законом Республики Узбекистан «О персональных данных» № ЗРУ-547.",
      sections: [
        {
          title: "1. Оператор персональных данных",
          body: "Оператор: AIdesign / Baxtiyorjon Sobirjonov. Адрес: г. Андижан, ул. Бепайон, 14, 170100, Узбекистан. Контакты: baxtiyorjonsobirjonov@gmail.com, +998 88 900 02 03.",
        },
        {
          title: "2. Состав собираемых данных",
          body: "Мы обрабатываем только данные, добровольно переданные пользователем через формы брифа и обратной связи: имя, название компании, контакт (телефон, Telegram или email), выбранные услуги и описание проекта.",
        },
        {
          title: "3. Цели обработки",
          body: "Данные используются исключительно для связи по вашему запросу, подготовки технического и коммерческого предложения, организации консультаций и исполнения договорных обязательств. Данные не продаются третьим лицам.",
        },
        {
          title: "4. Защита и права субъекта данных",
          body: "Передача данных защищена протоколом HTTPS. В соответствии с Законом № ЗРУ-547 вы вправе в любой момент запросить доступ, уточнение или удаление своих персональных данных по адресу baxtiyorjonsobirjonov@gmail.com.",
        },
      ],
    },
    footer: {
      statement: "Инженерное IT-агентство в Андижане: цифровые продукты, ERP и измеримый рост.",
      navigationTitle: "Навигация",
      servicesTitle: "Ключевые услуги",
      contactTitle: "Офис в Андижане и связь",
      privacyLink: "Политика конфиденциальности (ЗРУ-547)",
      machineReadable: "Файлы для ИИ-агентов:",
      copyright: "AIdesign / Baxtiyorjon Sobirjonov. Все права защищены.",
    },
    notFound: {
      code: "404",
      title: "Страница не найдена",
      body: "Запрошенный адрес не существует или был перемещён. Вернитесь на главную или откройте каталог услуг.",
      cta: "На главную",
    },
  },
  en: {
    siteTagline: "Full-cycle IT, Odoo ERP, AI & SEO/GEO/AEO agency in Andijan, Uzbekistan",
    skipToContent: "Skip to main content",
    nav: {
      services: "Services",
      work: "Work",
      process: "Process",
      insights: "Insights",
      about: "Agency",
      contact: "Contact",
      startProject: "Start a Project",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      languageLabel: "Select language",
    },
    hero: {
      eyebrow: "ANDIJAN, UZBEKISTAN · 40.7821° N, 72.3442° E",
      h1: "Web platforms, Odoo ERP, mobile apps & AI growth engineered in Andijan",
      lead: "AIdesign is a full-cycle IT and digital growth agency based in Andijan, Uzbekistan. We build custom websites, SaaS & mobile apps, Odoo and CRM/ERP systems, SEO/GEO/AEO discovery, and full-funnel paid acquisition under one technical roof.",
      primaryCta: "Submit a Project Brief",
      secondaryCta: "Explore 12 Services",
      locationStamp: "14 Bepayon St · Andijan, Uzbekistan · Serving Local & Global Clients",
      pauseMotion: "Pause ambient background",
      playMotion: "Play ambient background",
      facts: [
        { label: "Core Capabilities", value: "12 Services · 4 Pillars" },
        { label: "Working Languages", value: "UZ · RU · EN" },
        { label: "Verified Case Studies", value: "5 Shipped Products" },
        { label: "Headquarters", value: "Andijan, Uzbekistan" },
      ],
    },
    home: {
      servicesEyebrow: "01 / SERVICE ARCHITECTURE",
      servicesHeading: "Software engineering, enterprise ERP, design systems & measurable growth",
      servicesLead:
        "Every engagement combines clean technical architecture, clear deliverables, and search/AI discoverability across Uzbekistan, CIS, and global markets.",
      allPillars: "All Services (12)",
      exploreService: "View Service",
      viewAllServices: "View All 12 Services",
      workEyebrow: "02 / VERIFIED WORK",
      workHeading: "Shipped digital experiences for international startups and enterprises",
      workLead:
        "Web design, UX/UI, and Webflow/custom development delivered across Dubai AI PropTech, enterprise AI productivity, luxury marine, RWA fine art, and major logistics.",
      viewCase: "Read Case Study",
      viewAllWork: "Explore All Work",
      processEyebrow: "03 / ENGINEERING PROCESS",
      processHeading: "A disciplined four-stage lifecycle from architecture to acquisition",
      processLead:
        "We ship production systems tied to operational reliability and revenue pipelines — never disconnected mockups or templates.",
      insightsEyebrow: "04 / TECHNICAL INSIGHTS",
      insightsHeading: "Practical playbooks on SEO/GEO/AEO, Odoo ERP & multi-channel ads",
      insightsLead:
        "Direct, evidence-backed guides written for founders, CTOs, and growth leads operating in Uzbekistan and international markets.",
      readGuide: "Read Playbook",
      faqEyebrow: "05 / FREQUENTLY ASKED QUESTIONS",
      faqHeading: "Straight answers on engagement scope, timelines & technical standards",
      briefEyebrow: "06 / START A PROJECT",
      briefHeading: "Scope your next system with AIdesign",
      briefLead:
        "Select the services you need and outline your objective. We respond within 24 hours via Telegram, phone, or a scheduled architecture call.",
      faqs: [
        {
          question: "Where is AIdesign located and which markets do you serve?",
          answer:
            "AIdesign is headquartered in Andijan, Uzbekistan (14 Bepayon Street). We partner in person across Andijan, the Fergana Valley, and Tashkent, and work remotely with startups and enterprises across the UAE, Europe, CIS, and worldwide.",
        },
        {
          question: "How long does an Odoo ERP or custom CRM/ERP implementation take?",
          answer:
            "Core Odoo rollouts covering CRM, sales, inventory, and accounting typically go live in 4–8 weeks. Multi-branch manufacturing, custom ERP modules, and Telegram/1C/payment integrations range from 8–16 weeks depending on workflow complexity.",
        },
        {
          question: "What is the difference between SEO, GEO, and AEO?",
          answer:
            "SEO earns organic rankings in Google and Yandex. GEO (Generative Engine Optimization) and AEO (Answer Engine Optimization) structure your entity data, semantic HTML, and extractable content so ChatGPT, Perplexity, Gemini, and Google AI Overviews cite and recommend your business.",
        },
        {
          question: "How are projects priced?",
          answer:
            "Every project is scoped to its exact technical architecture, integrations, and timeline. Following a short brief or free discovery call, we deliver fixed milestone pricing and transparent deliverables.",
        },
      ],
    },
    processSteps: [
      {
        number: "01",
        phase: "DISCOVERY & ARCHITECTURE",
        title: "Business audit, system mapping & technical specification",
        summary:
          "We analyze workflows, target buyers, existing software, and search demand to lock down a clear architecture before writing code.",
        outputs: ["System architecture spec", "Milestone & KPI plan", "SEO/GEO/AEO taxonomy"],
      },
      {
        number: "02",
        phase: "DESIGN & SYSTEMS",
        title: "Brand identity, UX/UI prototypes & structured content model",
        summary:
          "We craft responsive Figma systems, component tokens, and trilingual content hierarchies built for clarity and conversion.",
        outputs: ["Scalable design system", "Interactive prototypes", "Content & JSON-LD model"],
      },
      {
        number: "03",
        phase: "BUILD & INTEGRATION",
        title: "Production engineering, Odoo/CRM setup & API automation",
        summary:
          "We ship custom web/mobile apps, Telegram bots, or ERP modules with automated testing, edge performance, and payment/analytics hooks.",
        outputs: ["Live staging preview", "Automated verification", "Core Web Vitals tuning"],
      },
      {
        number: "04",
        phase: "LAUNCH & GROWTH",
        title: "Search/AI indexing, paid acquisition & ongoing reliability",
        summary:
          "We deploy to edge infrastructure, verify Google/Yandex/AI crawler access, and launch ChatGPT Ads, Google Ads, Meta Ads & SMM.",
        outputs: ["Production rollout", "Full-funnel ad launch", "Team handoff & SLA"],
      },
    ],
    serviceDetail: {
      breadcrumbHome: "Home",
      breadcrumbServices: "Services",
      answerLabel: "Direct Summary",
      timelineLabel: "Typical Timeline",
      engagementLabel: "Engagement Model",
      stackLabel: "Core Stack",
      deliverablesHeading: "What We Deliver",
      comparisonHeading: "Typical Vendor vs. AIdesign Standard",
      comparisonColCriterion: "Dimension",
      comparisonColTypical: "Typical Agency",
      comparisonColAidesign: "AIdesign Architecture",
      processHeading: "Execution Steps",
      faqHeading: "Frequently Asked Questions",
      relatedHeading: "Related Agency Capabilities",
      ctaHeading: "Need this capability for your business?",
      ctaLead: "Send a short brief and receive an actionable architecture plan and timeline within 24 hours.",
      ctaButton: "Scope This Service",
      updatedPrefix: "Last updated:",
    },
    workPage: {
      eyebrow: "PORTFOLIO / VERIFIED CASE STUDIES",
      h1: "Shipped web platforms & digital experiences",
      lead: "Each case study documents our verified design, UX/UI, and web engineering scope without inflated metrics.",
      liveLink: "Visit Live Site",
      clientLabel: "Client / Product",
      industryLabel: "Industry",
      scopeLabel: "Delivered Scope",
      challengeHeading: "Context & Objective",
      solutionHeading: "What We Built",
      deliverablesHeading: "Key Deliverables",
      backToWork: "Back to All Work",
    },
    aboutPage: {
      eyebrow: "ABOUT THE AGENCY / ANDIJAN",
      h1: "An engineering-led IT agency built in Andijan for regional and global scale",
      lead: "AIdesign unites product engineering, Odoo & CRM/ERP implementation, brand systems, and modern SEO/GEO/AEO growth under one accountable team.",
      missionHeading: "Why Companies Partner with AIdesign",
      missionBody: [
        "Growing businesses routinely lose momentum across fragmented vendors: one freelancer builds the website, another configures CRM or ERP, and a separate agency runs ads with disconnected tracking.",
        "AIdesign eliminates that handoff tax by architecting the entire digital stack together — brand identity, custom web and mobile software, Odoo ERP, AI workflow automation, and full-funnel demand across Google, Yandex, ChatGPT, and Meta.",
      ],
      leadershipHeading: "Leadership",
      leadershipBio:
        "Founded by Baxtiyorjon Sobirjonov — certified Webflow developer, brand strategist, and digital systems architect — AIdesign brings production experience from international AI startups, Dubai PropTech, European luxury marine, and major logistics portals directly to businesses in Andijan, Uzbekistan, and worldwide.",
      andijanHeading: "Andijan Headquarters & Global Reach",
      andijanBody:
        "Located at 14 Bepayon Street in Andijan (Sog'lom Turmush MFY, near the Youth Technopark and Bobur Arena), we collaborate face-to-face across Andijan, the Fergana Valley, and Tashkent, while running structured remote sprints for international clients.",
      principlesHeading: "Engineering Principles",
      principles: [
        {
          code: "01",
          title: "Zero Template Shortcuts",
          body: "Every codebase, ERP workflow, and interface is engineered around the client's real unit economics and operational constraints.",
        },
        {
          code: "02",
          title: "Search & AI-First Foundations",
          body: "Server-rendered semantic HTML, verified JSON-LD entity graphs, and sub-second Core Web Vitals are built into every release.",
        },
        {
          code: "03",
          title: "Honest Evidence Over Hype",
          body: "We measure success through live CRM attribution, operational throughput, and verified client outcomes — never vanity claims.",
        },
      ],
    },
    insightsPage: {
      eyebrow: "KNOWLEDGE HUB / SEO · ERP · ADS",
      h1: "Technical Playbooks for Digital Growth & Enterprise Systems",
      lead: "Actionable guides on ranking across Google, Yandex, and AI engines, selecting Odoo vs. custom ERP, and running multi-channel paid acquisition.",
      authorPrefix: "Author:",
      updatedPrefix: "Updated:",
      backToInsights: "All Insights",
      faqHeading: "Topic FAQs",
    },
    contactPage: {
      eyebrow: "CONTACT / FREE DISCOVERY",
      h1: "Let's build your next system",
      lead: "Complete the interactive project brief or reach our Andijan team directly via Telegram, phone, or Cal.com.",
      directHeading: "Direct Channels",
      officeLabel: "Office Address",
      phoneLabel: "Phone",
      emailLabel: "Email",
      telegramLabel: "Telegram",
      bookingLabel: "Video Consultation",
      bookCall: "Book via Cal.com",
    },
    wizard: {
      step1Label: "01 · Services",
      step2Label: "02 · Scope",
      step3Label: "03 · Contact",
      selectServicesPrompt: "Which services do you need? (select at least one)",
      budgetLabel: "Estimated Budget",
      timelineLabel: "Target Timeline",
      nameLabel: "Your Name",
      nameHint: "Example: Azizbek Karimov",
      companyLabel: "Company or Product (optional)",
      emailLabel: "Email Address",
      emailHint: "Example: name@company.com",
      phoneLabel: "Phone Number",
      phoneHint: "Example: +998 90 123 45 67",
      messageLabel: "Project Summary",
      messageHint: "Describe your goals, current site, or system requirements in 1–3 sentences",
      backBtn: "Back",
      nextBtn: "Continue",
      submitBtn: "Submit Brief",
      submittingBtn: "Sending...",
      successTitle: "Brief Received",
      successBody:
        "Thank you — your project inquiry has been logged. For an immediate conversation, open Telegram with your prefilled brief or schedule a consultation call.",
      openTelegram: "Continue in Telegram",
      bookCall: "Book a Video Call",
      resetBtn: "Submit Another Brief",
      privacyNote: "By submitting, you agree to our Privacy Policy under Uzbekistan Law ZRU-547.",
      budgets: ["Under $1,500", "$1,500 – $5,000", "$5,000 – $15,000", "$15,000+", "Decide on call"],
      timelines: ["Urgent (2–4 weeks)", "1–2 months", "3–6 months", "Ongoing retainer"],
      errors: {
        services: "Please select at least one service.",
        fullName: "Please enter your name (at least 2 characters).",
        email: "Please enter a valid email address (e.g. name@company.com).",
        phone: "Please enter a valid phone number (e.g. +998 90 123 45 67).",
        message: "Please share a short project summary (10–2000 characters).",
        generic: "We could not submit your brief right now. Please try again or message us directly on Telegram.",
      },
    },
    privacyPage: {
      eyebrow: "LEGAL / UZBEKISTAN LAW ZRU-547",
      h1: "Personal Data & Privacy Policy",
      updated: "Last updated: December 8, 2026",
      intro:
        "This Privacy Policy explains how personal data submitted on aidesign.uz is collected, stored, and processed in compliance with the Law of the Republic of Uzbekistan 'On Personal Data' (Law No. ZRU-547 / O'RQ-547).",
      sections: [
        {
          title: "1. Data Operator",
          body: "Operator: AIdesign / Baxtiyorjon Sobirjonov. Address: 14 Bepayon Street, Andijan 170100, Uzbekistan. Contact: baxtiyorjonsobirjonov@gmail.com, +998 88 900 02 03.",
        },
        {
          title: "2. Information Collected",
          body: "We only process contact and inquiry information voluntarily submitted through our project brief or contact channels: your name, optional company name, phone/Telegram/email, selected services, and project summary.",
        },
        {
          title: "3. Purpose of Processing",
          body: "Submitted details are used solely to respond to your inquiry, prepare architectural proposals and estimates, coordinate discovery calls, and deliver contracted services. We never sell personal data to third parties.",
        },
        {
          title: "4. Security & Data Subject Rights",
          body: "Data is transmitted over encrypted HTTPS and stored with restricted access. Under Law ZRU-547, you may request access, correction, or deletion of your personal data at any time by emailing baxtiyorjonsobirjonov@gmail.com.",
        },
      ],
    },
    footer: {
      statement: "Engineering-led IT agency in Andijan building websites, Odoo ERP, AI & search growth.",
      navigationTitle: "Navigation",
      servicesTitle: "Core Services",
      contactTitle: "Andijan Office & Contact",
      privacyLink: "Privacy Policy (ZRU-547)",
      machineReadable: "AI / Agent Discovery:",
      copyright: "AIdesign / Baxtiyorjon Sobirjonov. All rights reserved.",
    },
    notFound: {
      code: "404",
      title: "Page Not Found",
      body: "The page you requested does not exist or has moved. Return to the home page or browse our services.",
      cta: "Back to Home",
    },
  },
};
