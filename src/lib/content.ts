import type { PillarSlug } from "../data/agency";
import { INSIGHTS_DATA } from "../data/insights";
import { PROJECTS_DATA } from "../data/projects";
import {
  SERVICES_DATA,
  type FaqItem,
  type ServiceComparisonRow,
  type ServiceDeliverable,
  type ServiceProcessStep,
} from "../data/services";
import type { Locale } from "./i18n";

export interface CmsImageObject {
  id: string;
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
}

export interface CmsContentRef {
  collection: string;
  id: string;
  slug: string;
}

export interface ServiceViewModel {
  slug: string;
  code: string;
  pillar: PillarSlug;
  sortOrder: number;
  title: string;
  tagline: string;
  answerSummary: string;
  timeline: string;
  engagementModel: string;
  techStack: string[];
  deliverables: ServiceDeliverable[];
  comparisonRows: ServiceComparisonRow[];
  processSteps: ServiceProcessStep[];
  faqs: FaqItem[];
  bodyParagraphs: string[];
  portableText?: unknown[];
  featuredImage?: CmsImageObject;
  cmsRef?: CmsContentRef;
  updatedAt: string;
}

export interface ProjectViewModel {
  slug: string;
  client: string;
  industry: string;
  scope: string;
  year?: string;
  liveUrl: string;
  sortOrder: number;
  accentLabel: string;
  scopeTags: string[];
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  bodyParagraphs: string[];
  portableText?: unknown[];
  featuredImage?: CmsImageObject;
  cmsRef?: CmsContentRef;
}

export interface InsightViewModel {
  slug: string;
  topicSlug: string;
  title: string;
  excerpt: string;
  answerSummary: string;
  readingTime: string;
  updatedAt: string;
  sections: Array<{ heading: string; paragraphs: string[] }>;
  faqs: FaqItem[];
  portableText?: unknown[];
  featuredImage?: CmsImageObject;
  cmsRef?: CmsContentRef;
}

interface CacheCapableAstro {
  readonly cache?: {
    readonly enabled?: boolean;
    set?(hint: any): void;
  };
}

function registerCacheHint(astro: CacheCapableAstro | undefined, cacheHint: unknown): void {
  if (astro?.cache?.enabled && typeof astro.cache.set === "function" && cacheHint) {
    astro.cache.set(cacheHint);
  }
}

async function tryImportEmDash(): Promise<Record<string, any> | null> {
  try {
    const mod = await import("emdash");
    return mod as Record<string, any>;
  } catch {
    return null;
  }
}

function fallbackService(slug: string, locale: Locale): ServiceViewModel | null {
  const def = SERVICES_DATA.find((s) => s.slug === slug);
  if (!def) return null;
  const copy = def.locales[locale];
  return {
    slug: def.slug,
    code: def.code,
    pillar: def.pillar,
    sortOrder: def.sortOrder,
    title: copy.title,
    tagline: copy.tagline,
    answerSummary: copy.answerSummary,
    timeline: copy.timeline,
    engagementModel: copy.engagementModel,
    techStack: def.techStack,
    deliverables: copy.deliverables,
    comparisonRows: copy.comparisonRows,
    processSteps: copy.processSteps,
    faqs: copy.faqs,
    bodyParagraphs: copy.bodyParagraphs,
    updatedAt: "2026-12-08",
  };
}

function mapCmsService(entry: any, locale: Locale): ServiceViewModel {
  const d = entry.data ?? {};
  const slug = String(d.slug || entry.id || "").replace(/^(ru|en)\//, "");
  const fallback = fallbackService(slug, locale);

  const techStack =
    typeof d.tech_stack === "string" && d.tech_stack.trim()
      ? d.tech_stack.split(",").map((s: string) => s.trim()).filter(Boolean)
      : (fallback?.techStack ?? []);

  return {
    slug,
    code: String(d.code || fallback?.code || "00"),
    pillar: (d.pillar || fallback?.pillar || "engineering") as PillarSlug,
    sortOrder: Number(d.sort_order ?? fallback?.sortOrder ?? 99),
    title: String(d.title || fallback?.title || slug),
    tagline: String(d.tagline || fallback?.tagline || ""),
    answerSummary: String(d.answer_summary || fallback?.answerSummary || ""),
    timeline: String(d.timeline || fallback?.timeline || ""),
    engagementModel: String(d.engagement_model || fallback?.engagementModel || ""),
    techStack,
    deliverables:
      Array.isArray(d.deliverables) && d.deliverables.length > 0
        ? d.deliverables
        : (fallback?.deliverables ?? []),
    comparisonRows:
      Array.isArray(d.comparison_rows) && d.comparison_rows.length > 0
        ? d.comparison_rows
        : (fallback?.comparisonRows ?? []),
    processSteps:
      Array.isArray(d.process_steps) && d.process_steps.length > 0
        ? d.process_steps
        : (fallback?.processSteps ?? []),
    faqs: Array.isArray(d.faqs) && d.faqs.length > 0 ? d.faqs : (fallback?.faqs ?? []),
    bodyParagraphs: fallback?.bodyParagraphs ?? [],
    portableText: Array.isArray(d.content) ? d.content : undefined,
    featuredImage: d.featured_image && typeof d.featured_image === "object" ? d.featured_image : undefined,
    cmsRef: d.id ? { collection: "services", id: String(d.id), slug } : undefined,
    updatedAt: d.updatedAt instanceof Date ? d.updatedAt.toISOString().slice(0, 10) : "2026-12-08",
  };
}

export async function getServices(
  locale: Locale,
  astro?: CacheCapableAstro,
): Promise<ServiceViewModel[]> {
  const emdash = await tryImportEmDash();
  if (emdash?.getEmDashCollection) {
    try {
      const res = await emdash.getEmDashCollection("services", {
        locale,
        status: "published",
        limit: 50,
      });
      registerCacheHint(astro, res?.cacheHint);
      if (Array.isArray(res?.entries) && res.entries.length > 0) {
        return res.entries
          .map((e: any) => mapCmsService(e, locale))
          .sort((a: ServiceViewModel, b: ServiceViewModel) => a.sortOrder - b.sortOrder);
      }
    } catch {
      // Pre-seed or non-Astro runtime: fall back cleanly below.
    }
  }

  return SERVICES_DATA.map((s) => fallbackService(s.slug, locale)!).sort(
    (a, b) => a.sortOrder - b.sortOrder,
  );
}

export async function getServiceBySlug(
  locale: Locale,
  slug: string,
  astro?: CacheCapableAstro,
): Promise<ServiceViewModel | null> {
  const emdash = await tryImportEmDash();
  if (emdash?.getEmDashEntry) {
    try {
      const res = await emdash.getEmDashEntry("services", slug, { locale });
      registerCacheHint(astro, res?.cacheHint);
      if (res?.entry) {
        return mapCmsService(res.entry, locale);
      }
    } catch {
      // Fallback below
    }
  }

  return fallbackService(slug, locale);
}

function fallbackProject(slug: string, locale: Locale): ProjectViewModel | null {
  const def = PROJECTS_DATA.find((p) => p.slug === slug);
  if (!def) return null;
  const copy = def.locales[locale];
  return {
    slug: def.slug,
    client: def.client,
    industry: copy.industry,
    scope: copy.scope,
    liveUrl: def.liveUrl,
    sortOrder: def.sortOrder,
    accentLabel: def.accentLabel,
    scopeTags: def.scopeTags,
    title: copy.title,
    summary: copy.summary,
    challenge: copy.challenge,
    solution: copy.solution,
    deliverables: copy.deliverables,
    bodyParagraphs: copy.bodyParagraphs,
  };
}

function mapCmsProject(entry: any, locale: Locale): ProjectViewModel {
  const d = entry.data ?? {};
  const slug = String(d.slug || entry.id || "").replace(/^(ru|en)\//, "");
  const fallback = fallbackProject(slug, locale);

  const scopeTags =
    typeof d.scope_tags === "string" && d.scope_tags.trim()
      ? d.scope_tags.split(",").map((s: string) => s.trim()).filter(Boolean)
      : (fallback?.scopeTags ?? []);

  const deliverables =
    Array.isArray(d.deliverables) && d.deliverables.length > 0
      ? d.deliverables.map((row: any) => (typeof row === "string" ? row : String(row?.item || "")))
      : (fallback?.deliverables ?? []);

  return {
    slug,
    client: String(d.client || fallback?.client || slug),
    industry: String(d.industry || fallback?.industry || ""),
    scope: fallback?.scope || scopeTags.join(" · "),
    year: d.year ? String(d.year) : undefined,
    liveUrl: String(d.live_url || fallback?.liveUrl || ""),
    sortOrder: Number(d.sort_order ?? fallback?.sortOrder ?? 99),
    accentLabel: fallback?.accentLabel || String(d.industry || "").toUpperCase(),
    scopeTags,
    title: String(d.title || fallback?.title || slug),
    summary: String(d.summary || fallback?.summary || ""),
    challenge: String(d.challenge || fallback?.challenge || ""),
    solution: String(d.solution || fallback?.solution || ""),
    deliverables,
    bodyParagraphs: fallback?.bodyParagraphs ?? [],
    portableText: Array.isArray(d.content) ? d.content : undefined,
    featuredImage: d.featured_image && typeof d.featured_image === "object" ? d.featured_image : undefined,
    cmsRef: d.id ? { collection: "projects", id: String(d.id), slug } : undefined,
  };
}

export async function getProjects(
  locale: Locale,
  astro?: CacheCapableAstro,
): Promise<ProjectViewModel[]> {
  const emdash = await tryImportEmDash();
  if (emdash?.getEmDashCollection) {
    try {
      const res = await emdash.getEmDashCollection("projects", {
        locale,
        status: "published",
        limit: 30,
      });
      registerCacheHint(astro, res?.cacheHint);
      if (Array.isArray(res?.entries) && res.entries.length > 0) {
        return res.entries
          .map((e: any) => mapCmsProject(e, locale))
          .sort((a: ProjectViewModel, b: ProjectViewModel) => a.sortOrder - b.sortOrder);
      }
    } catch {
      // Fallback below
    }
  }

  return PROJECTS_DATA.map((p) => fallbackProject(p.slug, locale)!).sort(
    (a, b) => a.sortOrder - b.sortOrder,
  );
}

export async function getProjectBySlug(
  locale: Locale,
  slug: string,
  astro?: CacheCapableAstro,
): Promise<ProjectViewModel | null> {
  const emdash = await tryImportEmDash();
  if (emdash?.getEmDashEntry) {
    try {
      const res = await emdash.getEmDashEntry("projects", slug, { locale });
      registerCacheHint(astro, res?.cacheHint);
      if (res?.entry) {
        return mapCmsProject(res.entry, locale);
      }
    } catch {
      // Fallback below
    }
  }

  return fallbackProject(slug, locale);
}

function fallbackInsight(slug: string, locale: Locale): InsightViewModel | null {
  const def = INSIGHTS_DATA.find((i) => i.slug === slug);
  if (!def) return null;
  const copy = def.locales[locale];
  return {
    slug: def.slug,
    topicSlug: def.topicSlug,
    title: copy.title,
    excerpt: copy.excerpt,
    answerSummary: copy.answerSummary,
    readingTime: copy.readingTime,
    updatedAt: def.updatedAt,
    sections: copy.sections,
    faqs: copy.faqs,
  };
}

function mapCmsInsight(entry: any, locale: Locale): InsightViewModel {
  const d = entry.data ?? {};
  const slug = String(d.slug || entry.id || "").replace(/^(ru|en)\//, "");
  const fallback = fallbackInsight(slug, locale);

  return {
    slug,
    topicSlug: fallback?.topicSlug || "seo-geo-aeo",
    title: String(d.title || fallback?.title || slug),
    excerpt: String(d.excerpt || fallback?.excerpt || ""),
    answerSummary: String(d.answer_summary || fallback?.answerSummary || ""),
    readingTime: String(d.reading_time || fallback?.readingTime || "5 min"),
    updatedAt: String(d.updated_label || fallback?.updatedAt || "2026-12-08"),
    sections: fallback?.sections ?? [],
    faqs: Array.isArray(d.faqs) && d.faqs.length > 0 ? d.faqs : (fallback?.faqs ?? []),
    portableText: Array.isArray(d.content) ? d.content : undefined,
    featuredImage: d.featured_image && typeof d.featured_image === "object" ? d.featured_image : undefined,
    cmsRef: d.id ? { collection: "insights", id: String(d.id), slug } : undefined,
  };
}

export async function getInsights(
  locale: Locale,
  astro?: CacheCapableAstro,
): Promise<InsightViewModel[]> {
  const emdash = await tryImportEmDash();
  if (emdash?.getEmDashCollection) {
    try {
      const res = await emdash.getEmDashCollection("insights", {
        locale,
        status: "published",
        limit: 30,
      });
      registerCacheHint(astro, res?.cacheHint);
      if (Array.isArray(res?.entries) && res.entries.length > 0) {
        return res.entries.map((e: any) => mapCmsInsight(e, locale));
      }
    } catch {
      // Fallback below
    }
  }

  return INSIGHTS_DATA.map((i) => fallbackInsight(i.slug, locale)!);
}

export async function getInsightBySlug(
  locale: Locale,
  slug: string,
  astro?: CacheCapableAstro,
): Promise<InsightViewModel | null> {
  const emdash = await tryImportEmDash();
  if (emdash?.getEmDashEntry) {
    try {
      const res = await emdash.getEmDashEntry("insights", slug, { locale });
      registerCacheHint(astro, res?.cacheHint);
      if (res?.entry) {
        return mapCmsInsight(res.entry, locale);
      }
    } catch {
      // Fallback below
    }
  }

  return fallbackInsight(slug, locale);
}
