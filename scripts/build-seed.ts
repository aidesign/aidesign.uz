import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { AGENCY, PILLARS } from "../src/data/agency";
import { INSIGHTS_DATA } from "../src/data/insights";
import { PROJECTS_DATA } from "../src/data/projects";
import { SERVICES_DATA } from "../src/data/services";
import { UI_COPY } from "../src/data/ui-copy";
import { LOCALES, localizePath, type Locale } from "../src/lib/i18n";

function toPortableText(
  paragraphs: string[],
  sections?: Array<{ heading: string; paragraphs: string[] }>,
) {
  const blocks: Array<Record<string, unknown>> = [];
  for (const p of paragraphs) {
    blocks.push({
      _type: "block",
      style: "normal",
      children: [{ _type: "span", text: p }],
    });
  }
  if (sections) {
    for (const sec of sections) {
      blocks.push({
        _type: "block",
        style: "h2",
        children: [{ _type: "span", text: sec.heading }],
      });
      for (const p of sec.paragraphs) {
        blocks.push({
          _type: "block",
          style: "normal",
          children: [{ _type: "span", text: p }],
        });
      }
    }
  }
  return blocks;
}

function buildSeed() {
  const serviceEntries: Array<Record<string, unknown>> = [];
  for (const svc of SERVICES_DATA) {
    const sourceId = `svc-${svc.slug}-uz`;
    for (const locale of LOCALES) {
      const copy = svc.locales[locale];
      const entry: Record<string, unknown> = {
        id: `svc-${svc.slug}-${locale}`,
        slug: svc.slug,
        locale,
        status: "published",
        data: {
          title: copy.title,
          code: svc.code,
          pillar: svc.pillar,
          sort_order: svc.sortOrder,
          tagline: copy.tagline,
          answer_summary: copy.answerSummary,
          timeline: copy.timeline,
          engagement_model: copy.engagementModel,
          tech_stack: svc.techStack.join(", "),
          deliverables: copy.deliverables.map((d) => ({
            title: d.title,
            description: d.description,
          })),
          comparison_rows: copy.comparisonRows.map((r) => ({
            criterion: r.criterion,
            typical: r.typical,
            aidesign: r.aidesign,
          })),
          process_steps: copy.processSteps.map((s) => ({
            step: s.step,
            title: s.title,
            detail: s.detail,
          })),
          faqs: copy.faqs.map((f) => ({
            question: f.question,
            answer: f.answer,
          })),
          content: toPortableText(copy.bodyParagraphs),
        },
        taxonomies: {
          pillar: [svc.pillar],
        },
      };
      if (locale !== "uz") {
        entry.translationOf = sourceId;
      }
      serviceEntries.push(entry);
    }
  }

  const projectEntries: Array<Record<string, unknown>> = [];
  for (const proj of PROJECTS_DATA) {
    const sourceId = `proj-${proj.slug}-uz`;
    for (const locale of LOCALES) {
      const copy = proj.locales[locale];
      const entry: Record<string, unknown> = {
        id: `proj-${proj.slug}-${locale}`,
        slug: proj.slug,
        locale,
        status: "published",
        data: {
          title: copy.title,
          client: proj.client,
          industry: copy.industry,
          live_url: proj.liveUrl,
          sort_order: proj.sortOrder,
          scope_tags: proj.scopeTags.join(", "),
          summary: copy.summary,
          challenge: copy.challenge,
          solution: copy.solution,
          deliverables: copy.deliverables.map((item) => ({ item })),
          content: toPortableText(copy.bodyParagraphs),
        },
      };
      if (locale !== "uz") {
        entry.translationOf = sourceId;
      }
      projectEntries.push(entry);
    }
  }

  const insightEntries: Array<Record<string, unknown>> = [];
  for (const ins of INSIGHTS_DATA) {
    const sourceId = `ins-${ins.slug}-uz`;
    for (const locale of LOCALES) {
      const copy = ins.locales[locale];
      const entry: Record<string, unknown> = {
        id: `ins-${ins.slug}-${locale}`,
        slug: ins.slug,
        locale,
        status: "published",
        bylines: [{ byline: "byline-baxtiyorjon" }],
        data: {
          title: copy.title,
          excerpt: copy.excerpt,
          answer_summary: copy.answerSummary,
          reading_time: copy.readingTime,
          updated_label: ins.updatedAt,
          faqs: copy.faqs.map((f) => ({
            question: f.question,
            answer: f.answer,
          })),
          content: toPortableText([], copy.sections),
        },
        taxonomies: {
          topic: [ins.topicSlug],
        },
      };
      if (locale !== "uz") {
        entry.translationOf = sourceId;
      }
      insightEntries.push(entry);
    }
  }

  const pillarTaxonomies = LOCALES.map((locale: Locale) => {
    const base: Record<string, unknown> = {
      id: `tax-pillar-${locale}`,
      name: "pillar",
      locale,
      label:
        locale === "uz"
          ? "Xizmat yoʻnalishlari"
          : locale === "ru"
            ? "Направления услуг"
            : "Service Pillars",
      labelSingular:
        locale === "uz"
          ? "Yoʻnalish"
          : locale === "ru"
            ? "Направление"
            : "Pillar",
      terms: PILLARS.map((p) => {
        const term: Record<string, unknown> = {
          id: `term-pillar-${p.slug}-${locale}`,
          slug: p.slug,
          label: p.locales[locale].label,
          locale,
        };
        if (locale !== "uz") {
          term.translationOf = `term-pillar-${p.slug}-uz`;
        }
        return term;
      }),
    };
    if (locale === "uz") {
      base.hierarchical = false;
      base.collections = ["services"];
    } else {
      base.translationOf = "tax-pillar-uz";
    }
    return base;
  });

  const topicLabels: Record<string, Record<Locale, string>> = {
    "seo-geo-aeo": { uz: "SEO / GEO / AEO", ru: "SEO / GEO / AEO", en: "SEO / GEO / AEO" },
    "odoo-erp": { uz: "Odoo va ERP", ru: "Odoo и ERP", en: "Odoo & ERP" },
    "paid-growth": { uz: "Pullik reklama", ru: "Платный трафик", en: "Paid Growth" },
  };

  const topicTaxonomies = LOCALES.map((locale: Locale) => {
    const base: Record<string, unknown> = {
      id: `tax-topic-${locale}`,
      name: "topic",
      locale,
      label: locale === "uz" ? "Mavzular" : locale === "ru" ? "Темы" : "Topics",
      labelSingular: locale === "uz" ? "Mavzu" : locale === "ru" ? "Тема" : "Topic",
      terms: Object.entries(topicLabels).map(([slug, labels]) => {
        const term: Record<string, unknown> = {
          id: `term-topic-${slug}-${locale}`,
          slug,
          label: labels[locale],
          locale,
        };
        if (locale !== "uz") {
          term.translationOf = `term-topic-${slug}-uz`;
        }
        return term;
      }),
    };
    if (locale === "uz") {
      base.hierarchical = false;
      base.collections = ["insights"];
    } else {
      base.translationOf = "tax-topic-uz";
    }
    return base;
  });

  const menus = LOCALES.map((locale: Locale) => {
    const nav = UI_COPY[locale].nav;
    const menu: Record<string, unknown> = {
      id: `menu-primary-${locale}`,
      name: "primary",
      locale,
      label:
        locale === "uz"
          ? "Asosiy menyu"
          : locale === "ru"
            ? "Основное меню"
            : "Primary Navigation",
      items: [
        { type: "custom", label: nav.services, url: localizePath(locale, "/services") },
        { type: "custom", label: nav.work, url: localizePath(locale, "/work") },
        { type: "custom", label: nav.process, url: localizePath(locale, "/process") },
        { type: "custom", label: nav.insights, url: localizePath(locale, "/insights") },
        { type: "custom", label: nav.about, url: localizePath(locale, "/about") },
        { type: "custom", label: nav.contact, url: localizePath(locale, "/contact") },
      ],
    };
    if (locale !== "uz") {
      menu.translationOf = "menu-primary-uz";
    }
    return menu;
  });

  return {
    $schema: "https://emdashcms.com/seed.schema.json",
    version: "1",
    defaultLocale: "uz",
    meta: {
      name: "AIdesign — Andijan IT & Digital Growth Agency",
      description:
        "Trilingual (UZ/RU/EN) EmDash schema and content for AIdesign (aidesign.uz): 12 services, 5 verified projects, 3 pillar guides, and leads.",
      author: AGENCY.operatorName,
    },
    settings: {
      title: AGENCY.brandName,
      tagline: UI_COPY.uz.siteTagline,
      timezone: "Asia/Tashkent",
      seo: {
        titleSeparator: "—",
      },
      social: {
        linkedin: AGENCY.socials.linkedin,
        instagram: AGENCY.socials.instagram,
        github: AGENCY.socials.github,
      },
    },
    collections: [
      {
        slug: "services",
        label: "Services",
        labelSingular: "Service",
        urlPattern: "/services/{slug}",
        supports: ["drafts", "revisions", "search", "seo"],
        fields: [
          { slug: "title", label: "Title", type: "string", required: true, searchable: true },
          { slug: "code", label: "Service Code", type: "string", translatable: false },
          {
            slug: "pillar",
            label: "Pillar",
            type: "select",
            translatable: false,
            validation: {
              options: ["engineering", "enterprise-ai", "design-brand", "growth-search"],
            },
          },
          { slug: "sort_order", label: "Sort Order", type: "integer", translatable: false },
          { slug: "tagline", label: "Tagline", type: "string", searchable: true },
          { slug: "answer_summary", label: "AEO/GEO Summary", type: "text", searchable: true },
          { slug: "timeline", label: "Typical Timeline", type: "string" },
          { slug: "engagement_model", label: "Engagement Model", type: "string" },
          { slug: "tech_stack", label: "Tech Stack", type: "string" },
          {
            slug: "deliverables",
            label: "Deliverables",
            type: "repeater",
            validation: {
              subFields: [
                { slug: "title", label: "Title", type: "string", required: true },
                { slug: "description", label: "Description", type: "text" },
              ],
            },
          },
          {
            slug: "comparison_rows",
            label: "Comparison Rows",
            type: "repeater",
            validation: {
              subFields: [
                { slug: "criterion", label: "Criterion", type: "string", required: true },
                { slug: "typical", label: "Typical Vendor", type: "string" },
                { slug: "aidesign", label: "AIdesign Standard", type: "string" },
              ],
            },
          },
          {
            slug: "process_steps",
            label: "Process Steps",
            type: "repeater",
            validation: {
              subFields: [
                { slug: "step", label: "Step Number", type: "string" },
                { slug: "title", label: "Title", type: "string", required: true },
                { slug: "detail", label: "Detail", type: "text" },
              ],
            },
          },
          {
            slug: "faqs",
            label: "FAQs",
            type: "repeater",
            validation: {
              subFields: [
                { slug: "question", label: "Question", type: "string", required: true },
                { slug: "answer", label: "Answer", type: "text", required: true },
              ],
            },
          },
          { slug: "content", label: "Body Content", type: "portableText", searchable: true },
          { slug: "featured_image", label: "Featured Image", type: "image" },
        ],
      },
      {
        slug: "projects",
        label: "Projects",
        labelSingular: "Project",
        urlPattern: "/work/{slug}",
        supports: ["drafts", "revisions", "search", "seo"],
        fields: [
          { slug: "title", label: "Title", type: "string", required: true, searchable: true },
          { slug: "client", label: "Client", type: "string", searchable: true },
          { slug: "industry", label: "Industry", type: "string" },
          { slug: "year", label: "Year (Optional)", type: "string", translatable: false },
          { slug: "live_url", label: "Live URL", type: "url", translatable: false },
          { slug: "sort_order", label: "Sort Order", type: "integer", translatable: false },
          { slug: "scope_tags", label: "Scope Tags", type: "string" },
          { slug: "summary", label: "Summary", type: "text", searchable: true },
          { slug: "challenge", label: "Challenge", type: "text" },
          { slug: "solution", label: "Solution", type: "text" },
          {
            slug: "deliverables",
            label: "Deliverables",
            type: "repeater",
            validation: {
              subFields: [{ slug: "item", label: "Deliverable", type: "string", required: true }],
            },
          },
          { slug: "content", label: "Case Study Narrative", type: "portableText", searchable: true },
          { slug: "featured_image", label: "Featured Image", type: "image" },
        ],
      },
      {
        slug: "insights",
        label: "Insights",
        labelSingular: "Insight",
        urlPattern: "/insights/{slug}",
        supports: ["drafts", "revisions", "search", "seo"],
        fields: [
          { slug: "title", label: "Title", type: "string", required: true, searchable: true },
          { slug: "excerpt", label: "Excerpt", type: "text", searchable: true },
          { slug: "answer_summary", label: "Direct Answer Summary", type: "text", searchable: true },
          { slug: "reading_time", label: "Reading Time", type: "string" },
          { slug: "updated_label", label: "Updated Date", type: "string", translatable: false },
          {
            slug: "faqs",
            label: "FAQs",
            type: "repeater",
            validation: {
              subFields: [
                { slug: "question", label: "Question", type: "string", required: true },
                { slug: "answer", label: "Answer", type: "text", required: true },
              ],
            },
          },
          { slug: "content", label: "Article Body", type: "portableText", searchable: true },
          { slug: "featured_image", label: "Featured Image", type: "image" },
        ],
      },
      {
        slug: "leads",
        label: "Project Leads",
        labelSingular: "Project Lead",
        routable: false,
        supports: ["search"],
        fields: [
          { slug: "title", label: "Inquiry Summary", type: "string", required: true, searchable: true },
          { slug: "full_name", label: "Full Name", type: "string", required: true, searchable: true },
          { slug: "company", label: "Company", type: "string", searchable: true },
          { slug: "contact_channel", label: "Contact Channel", type: "string", required: true },
          { slug: "services", label: "Selected Services", type: "string" },
          { slug: "budget_band", label: "Budget Band", type: "string" },
          { slug: "timeline", label: "Timeline", type: "string" },
          { slug: "locale", label: "Locale", type: "string" },
          { slug: "message", label: "Message", type: "text", searchable: true },
          { slug: "source_path", label: "Source Path", type: "string" },
        ],
      },
    ],
    taxonomies: [...pillarTaxonomies, ...topicTaxonomies],
    bylines: [
      {
        id: "byline-baxtiyorjon",
        slug: AGENCY.founder.slug,
        displayName: AGENCY.founder.name,
        bio: "Founder & Principal Architect at AIdesign (Andijan, Uzbekistan). Certified Webflow specialist, brand strategist, and full-cycle digital systems architect.",
        websiteUrl: AGENCY.canonicalOrigin,
      },
    ],
    menus,
    redirects: [
      { source: "/eyecan", destination: "/work", status: 301 },
      { source: "/resources", destination: "/insights", status: 301 },
    ],
    content: {
      services: serviceEntries,
      projects: projectEntries,
      insights: insightEntries,
    },
  };
}

const seed = buildSeed();
mkdirSync(resolve("seed"), { recursive: true });
writeFileSync(resolve("seed/seed.json"), `${JSON.stringify(seed, null, 2)}\n`, "utf8");
console.log(
  `Generated seed/seed.json (${seed.content.services.length} services, ${seed.content.projects.length} projects, ${seed.content.insights.length} insights)`,
);
