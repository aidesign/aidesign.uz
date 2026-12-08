import type { Locale } from "../lib/i18n";

export type PillarSlug = "engineering" | "enterprise-ai" | "design-brand" | "growth-search";

export interface PillarDefinition {
  slug: PillarSlug;
  index: string;
  locales: Record<
    Locale,
    {
      label: string;
      shortLabel: string;
      summary: string;
    }
  >;
}

export const AGENCY = {
  brandName: "AIdesign",
  operatorName: "AIdesign / Baxtiyorjon Sobirjonov",
  founder: {
    name: "Baxtiyorjon Sobirjonov",
    slug: "baxtiyorjon-sobirjonov",
    role: {
      uz: "Asoschi va bosh arxitektor",
      ru: "Основатель и главный архитектор",
      en: "Founder & Principal Architect",
    },
  },
  canonicalOrigin: "https://aidesign.uz",
  gtmId: "GTM-K2SWP5NB",
  email: "hello@aidesign.uz",
  leadDestinationEmail: "baxtiyorjonsobirjonov@gmail.com",
  phone: "+998 88 900 02 03",
  phoneHref: "tel:+998889000203",
  telegramHandle: "@aidesignpro",
  telegramUrl: "https://t.me/aidesignpro",
  bookingUrl: "https://cal.com/aidesignpro/meeting",
  address: {
    street: "Bepayon ko'chasi, 14",
    district: "Sog'lom Turmush MFY",
    city: "Andijon",
    cityEn: "Andijan",
    cityRu: "Андижан",
    postalCode: "170100",
    country: "UZ",
    countryName: {
      uz: "Oʻzbekiston",
      ru: "Узбекистан",
      en: "Uzbekistan",
    },
    formatted: {
      uz: "Andijon shahri, Bepayon koʻchasi, 14 (Sogʻlom Turmush MFY)",
      ru: "г. Андижан, ул. Бепайон, 14 (СГМ «Соглом Турмуш»)",
      en: "14 Bepayon Street, Andijan 170100, Uzbekistan",
    },
  },
  coordinates: {
    lat: 40.7821,
    lng: 72.3442,
  },
  socials: {
    telegram: "https://t.me/aidesignpro",
    linkedin: "https://www.linkedin.com/in/baxtiyorjon-s/",
    behance: "https://www.behance.net/aidesignpro",
    instagram: "https://www.instagram.com/baxtiyorjon_s/",
    github: "https://github.com/aidesign",
  },
  areaServed: ["Andijan", "Fergana Valley", "Uzbekistan", "CIS", "Worldwide"] as const,
  lastUpdated: "2026-12-08",
} as const;

export const PILLARS: PillarDefinition[] = [
  {
    slug: "engineering",
    index: "01",
    locales: {
      uz: {
        label: "Mahsulot va dasturiy injiniring",
        shortLabel: "Injiniring",
        summary:
          "Yuqori yuklamaga chidamli korporativ veb-saytlar, Webflow, SaaS platformalar, Telegram botlar hamda iOS/Android mobil ilovalar.",
      },
      ru: {
        label: "Продуктовая и веб-разработка",
        shortLabel: "Разработка",
        summary:
          "Быстрые корпоративные сайты, кастомный Webflow, веб-приложения и SaaS, Telegram-боты, а также мобильные приложения iOS и Android.",
      },
      en: {
        label: "Product & Software Engineering",
        shortLabel: "Engineering",
        summary:
          "High-performance custom websites, Webflow architecture, web apps, SaaS platforms, Telegram bots, and native-grade iOS & Android apps.",
      },
    },
  },
  {
    slug: "enterprise-ai",
    index: "02",
    locales: {
      uz: {
        label: "Korporativ tizimlar va AI",
        shortLabel: "Odoo, ERP & AI",
        summary:
          "Odoo ERP joriy etish, individual CRM/ERP tizimlari hamda savdo, ombor va xizmat koʻrsatish jarayonlarini AI orqali avtomatlashtirish.",
      },
      ru: {
        label: "Корпоративные системы и ИИ",
        shortLabel: "Odoo, ERP и ИИ",
        summary:
          "Внедрение Odoo ERP, разработка CRM и ERP под процессы компании, а также ИИ-автоматизация продаж, склада и поддержки.",
      },
      en: {
        label: "Enterprise Systems & AI",
        shortLabel: "Odoo, ERP & AI",
        summary:
          "End-to-end Odoo ERP rollouts, custom CRM/ERP software, and practical AI workflow automation integrated with operations and billing.",
      },
    },
  },
  {
    slug: "design-brand",
    index: "03",
    locales: {
      uz: {
        label: "Dizayn va brend tizimlari",
        shortLabel: "Brend & UX/UI",
        summary:
          "Strategik pozitsionlash, vizual aydentika, dizayn tizimlari va konversiyaga yoʻnaltirilgan mahsulot UX/UI interfeyslari.",
      },
      ru: {
        label: "Дизайн и бренд-системы",
        shortLabel: "Бренд и UX/UI",
        summary:
          "Бренд-стратегия, визуальная айдентика, дизайн-системы и интерфейсы UX/UI для сложных веб- и мобильных продуктов.",
      },
      en: {
        label: "Design & Brand Systems",
        shortLabel: "Brand & UX/UI",
        summary:
          "Strategy-led brand identity, scalable Figma design systems, and conversion-focused UX/UI architecture for startups and enterprises.",
      },
    },
  },
  {
    slug: "growth-search",
    index: "04",
    locales: {
      uz: {
        label: "Qidiruv, AI koʻrinish va reklama",
        shortLabel: "SEO, GEO & Ads",
        summary:
          "Google, Yandex va AI javob tizimlarida (SEO/GEO/AEO) koʻrinish, ChatGPT Ads, Google Ads, Meta Ads va tizimli SMM oʻsishi.",
      },
      ru: {
        label: "Поиск, AI-видимость и реклама",
        shortLabel: "SEO, GEO и Ads",
        summary:
          "Продвижение в Google, Яндекс и AI-ответах (SEO/GEO/AEO), запуск ChatGPT Ads, Google Ads, Meta Ads и системный SMM.",
      },
      en: {
        label: "Search, AI Discovery & Paid Growth",
        shortLabel: "SEO, GEO & Ads",
        summary:
          "Technical SEO, GEO & AEO for Google, Yandex, ChatGPT, and Perplexity, paired with ChatGPT Ads, Google Ads, Meta Ads, and SMM.",
      },
    },
  },
];

export const STATIC_CORE_PATHS = [
  "/",
  "/services",
  "/work",
  "/about",
  "/process",
  "/insights",
  "/contact",
  "/privacy",
] as const;
