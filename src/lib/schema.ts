import { AGENCY } from "../data/agency";
import { SERVICES_DATA, type FaqItem } from "../data/services";
import type { InsightViewModel, ProjectViewModel, ServiceViewModel } from "./content";
import { localizePath, normalizeOrigin, type Locale } from "./i18n";

export interface JsonLdGraph {
  "@context": "https://schema.org";
  "@graph": Array<Record<string, unknown>>;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbNode(
  origin: string,
  items: BreadcrumbItem[],
): Record<string, unknown> {
  const cleanOrigin = normalizeOrigin(origin);
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${cleanOrigin}${item.path === "/" ? "/" : item.path}`,
    })),
  };
}

export function buildFaqNode(faqs: FaqItem[]): Record<string, unknown> {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBaseGraph(origin: string, locale: Locale): JsonLdGraph {
  const cleanOrigin = normalizeOrigin(origin);
  const orgId = `${cleanOrigin}/#organization`;
  const founderId = `${cleanOrigin}/#founder`;
  const siteId = `${cleanOrigin}/#website`;

  const offerCatalogItems = SERVICES_DATA.map((svc) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: svc.locales[locale].title,
      url: `${cleanOrigin}${localizePath(locale, `/services/${svc.slug}`)}`,
    },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": orgId,
        name: AGENCY.brandName,
        alternateName: ["Aidesign.uz", "AIdesign Andijan", "AIDESIGN PRO"],
        url: cleanOrigin,
        email: AGENCY.email,
        telephone: AGENCY.phone,
        founder: { "@id": founderId },
        address: {
          "@type": "PostalAddress",
          streetAddress: AGENCY.address.street,
          addressLocality: AGENCY.address.cityEn,
          addressRegion: "Andijan Region",
          postalCode: AGENCY.address.postalCode,
          addressCountry: AGENCY.address.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: AGENCY.coordinates.lat,
          longitude: AGENCY.coordinates.lng,
        },
        areaServed: AGENCY.areaServed.map((area) => ({
          "@type": "Place",
          name: area,
        })),
        knowsAbout: [
          "Web Development",
          "Webflow Development",
          "Web Applications & SaaS",
          "Telegram Bots & Mini Apps",
          "Mobile App Development",
          "Odoo ERP Implementation",
          "CRM and ERP Systems",
          "AI Business Automation",
          "Brand Strategy & Identity",
          "UX/UI Design",
          "SEO, GEO and AEO",
          "ChatGPT Ads",
          "Google Ads",
          "Meta Ads and SMM",
        ],
        sameAs: [
          AGENCY.socials.telegram,
          AGENCY.socials.linkedin,
          AGENCY.socials.behance,
          AGENCY.socials.instagram,
          AGENCY.socials.github,
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${AGENCY.brandName} IT & Digital Growth Services`,
          itemListElement: offerCatalogItems,
        },
      },
      {
        "@type": "Person",
        "@id": founderId,
        name: AGENCY.founder.name,
        jobTitle: AGENCY.founder.role[locale],
        worksFor: { "@id": orgId },
        sameAs: [
          AGENCY.socials.linkedin,
          AGENCY.socials.instagram,
          AGENCY.socials.behance,
          AGENCY.socials.github,
        ],
      },
      {
        "@type": "WebSite",
        "@id": siteId,
        url: cleanOrigin,
        name: AGENCY.brandName,
        inLanguage: locale,
        publisher: { "@id": orgId },
      },
    ],
  };
}

export function buildServiceGraph(
  origin: string,
  locale: Locale,
  service: ServiceViewModel,
): JsonLdGraph {
  const cleanOrigin = normalizeOrigin(origin);
  const base = buildBaseGraph(cleanOrigin, locale);
  const serviceUrl = `${cleanOrigin}${localizePath(locale, `/services/${service.slug}`)}`;

  const nodes: Array<Record<string, unknown>> = [
    ...base["@graph"],
    {
      "@type": "Service",
      "@id": `${serviceUrl}#service`,
      name: service.title,
      serviceType: service.title,
      description: service.answerSummary,
      url: serviceUrl,
      provider: { "@id": `${cleanOrigin}/#organization` },
      areaServed: AGENCY.areaServed.map((area) => ({ "@type": "Place", name: area })),
    },
    buildBreadcrumbNode(cleanOrigin, [
      { name: AGENCY.brandName, path: localizePath(locale, "/") },
      {
        name: locale === "uz" ? "Xizmatlar" : locale === "ru" ? "Услуги" : "Services",
        path: localizePath(locale, "/services"),
      },
      { name: service.title, path: localizePath(locale, `/services/${service.slug}`) },
    ]),
  ];

  if (service.faqs.length > 0) {
    nodes.push(buildFaqNode(service.faqs));
  }

  return { "@context": "https://schema.org", "@graph": nodes };
}

export function buildProjectGraph(
  origin: string,
  locale: Locale,
  project: ProjectViewModel,
): JsonLdGraph {
  const cleanOrigin = normalizeOrigin(origin);
  const base = buildBaseGraph(cleanOrigin, locale);
  const projectUrl = `${cleanOrigin}${localizePath(locale, `/work/${project.slug}`)}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      ...base["@graph"],
      {
        "@type": "CreativeWork",
        "@id": `${projectUrl}#work`,
        name: project.title,
        description: project.summary,
        url: projectUrl,
        sameAs: project.liveUrl || undefined,
        creator: { "@id": `${cleanOrigin}/#organization` },
        about: project.industry,
        keywords: project.scopeTags.join(", "),
      },
      buildBreadcrumbNode(cleanOrigin, [
        { name: AGENCY.brandName, path: localizePath(locale, "/") },
        {
          name: locale === "uz" ? "Loyihalar" : locale === "ru" ? "Проекты" : "Work",
          path: localizePath(locale, "/work"),
        },
        { name: project.client, path: localizePath(locale, `/work/${project.slug}`) },
      ]),
    ],
  };
}

export function buildInsightGraph(
  origin: string,
  locale: Locale,
  insight: InsightViewModel,
): JsonLdGraph {
  const cleanOrigin = normalizeOrigin(origin);
  const base = buildBaseGraph(cleanOrigin, locale);
  const articleUrl = `${cleanOrigin}${localizePath(locale, `/insights/${insight.slug}`)}`;

  const nodes: Array<Record<string, unknown>> = [
    ...base["@graph"],
    {
      "@type": "Article",
      "@id": `${articleUrl}#article`,
      headline: insight.title,
      description: insight.excerpt,
      url: articleUrl,
      inLanguage: locale,
      datePublished: insight.updatedAt,
      dateModified: insight.updatedAt,
      author: { "@id": `${cleanOrigin}/#founder` },
      publisher: { "@id": `${cleanOrigin}/#organization` },
    },
    buildBreadcrumbNode(cleanOrigin, [
      { name: AGENCY.brandName, path: localizePath(locale, "/") },
      {
        name: locale === "uz" ? "Tahlillar" : locale === "ru" ? "Гайды" : "Insights",
        path: localizePath(locale, "/insights"),
      },
      { name: insight.title, path: localizePath(locale, `/insights/${insight.slug}`) },
    ]),
  ];

  if (insight.faqs.length > 0) {
    nodes.push(buildFaqNode(insight.faqs));
  }

  return { "@context": "https://schema.org", "@graph": nodes };
}
