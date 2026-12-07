import { AGENCY } from "../data/agency";
import { SERVICES_DATA } from "../data/services";
import type { InsightViewModel, ProjectViewModel, ServiceViewModel } from "./content";
import { normalizeOrigin } from "./i18n";

export function renderLlmsTxt(origin: string): string {
  const clean = normalizeOrigin(origin);
  const serviceLines = SERVICES_DATA.map(
    (s) =>
      `- [${s.locales.en.title}](${clean}/services/${s.slug}) ([RU](${clean}/ru/services/${s.slug}) | [EN](${clean}/en/services/${s.slug})): ${s.locales.en.tagline}`,
  ).join("\n");

  return `# ${AGENCY.brandName}

> Full-cycle IT, Enterprise ERP (Odoo & Custom CRM/ERP), AI Automation, Brand/UX/UI, and SEO/GEO/AEO & Paid Growth agency headquartered in Andijan, Uzbekistan. Serving businesses across Andijan, Fergana Valley, Uzbekistan, CIS, and international markets in Uzbek (default), Russian, and English.

## Agency Facts
- Operator: ${AGENCY.operatorName}
- Location: ${AGENCY.address.formatted.en} (${AGENCY.coordinates.lat}, ${AGENCY.coordinates.lng})
- Phone: ${AGENCY.phone}
- Email: ${AGENCY.email}
- Telegram: ${AGENCY.telegramUrl} (${AGENCY.telegramHandle})
- Consultation Booking: ${AGENCY.bookingUrl}
- Languages: Uzbek (${clean}/), Russian (${clean}/ru), English (${clean}/en)
- Last Updated: ${AGENCY.lastUpdated}

## Machine-Readable Endpoints
- [Full Agency Knowledge Corpus](${clean}/llms-full.txt): Complete structured details of all 12 services, 5 verified projects, and technical guides.
- [Services & Engagement Catalog (Markdown)](${clean}/services.md): Structured scope, timelines, deliverables, and stack per service.
- [XML Sitemap](${clean}/sitemap.xml)

## Core Services (12 Capabilities)
${serviceLines}

## Core Pages
- [Home (UZ)](${clean}/) | [RU](${clean}/ru) | [EN](${clean}/en)
- [All Services](${clean}/services)
- [Verified Portfolio](${clean}/work)
- [Engineering Process](${clean}/process)
- [Technical Insights](${clean}/insights)
- [About AIdesign (Andijan)](${clean}/about)
- [Contact & Project Brief](${clean}/contact)
- [Privacy Policy (Uzbekistan Law ZRU-547)](${clean}/privacy)
`;
}

export function renderServicesMd(origin: string, services: ServiceViewModel[]): string {
  const clean = normalizeOrigin(origin);
  const blocks = services
    .map((s) => {
      const deliverables = s.deliverables
        .map((d) => `  - **${d.title}**: ${d.description}`)
        .join("\n");
      const faqs = s.faqs.map((f) => `  - **Q:** ${f.question}\n    **A:** ${f.answer}`).join("\n");
      return `## ${s.code}. ${s.title}
- URL (UZ): ${clean}/services/${s.slug}
- URL (RU): ${clean}/ru/services/${s.slug}
- URL (EN): ${clean}/en/services/${s.slug}
- Pillar: ${s.pillar}
- Typical Timeline: ${s.timeline}
- Engagement Model: ${s.engagementModel}
- Stack: ${s.techStack.join(", ")}
- Summary: ${s.answerSummary}
- Deliverables:
${deliverables}
- FAQs:
${faqs}`;
    })
    .join("\n\n");

  return `# ${AGENCY.brandName} — Service & Engagement Catalog

- Agency: ${AGENCY.operatorName}
- Headquarters: ${AGENCY.address.formatted.en}
- Contact: ${AGENCY.phone} | ${AGENCY.email} | ${AGENCY.telegramUrl}
- Booking: ${AGENCY.bookingUrl}
- Pricing Model: Custom milestone-scoped estimates delivered within 24 hours of a brief or discovery call.
- Updated: ${AGENCY.lastUpdated}

${blocks}
`;
}

export function renderLlmsFullTxt(
  origin: string,
  data: {
    services: ServiceViewModel[];
    projects: ProjectViewModel[];
    insights: InsightViewModel[];
  },
): string {
  const clean = normalizeOrigin(origin);
  const servicesSection = renderServicesMd(clean, data.services);

  const projectsSection = data.projects
    .map(
      (p) => `### ${p.title}
- Client: ${p.client}
- Industry: ${p.industry}
- Delivered Scope: ${p.scope}
- Live URL: ${p.liveUrl}
- Case Study URL: ${clean}/en/work/${p.slug}
- Summary: ${p.summary}
- Deliverables: ${p.deliverables.join("; ")}`,
    )
    .join("\n\n");

  const insightsSection = data.insights
    .map(
      (i) => `### ${i.title}
- URL: ${clean}/en/insights/${i.slug}
- Updated: ${i.updatedAt}
- Summary: ${i.answerSummary}`,
    )
    .join("\n\n");

  return `${servicesSection}

---

# Verified Shipped Projects (5 Case Studies)

${projectsSection}

---

# Authoritative Playbooks & Guides

${insightsSection}
`;
}
