import type { APIRoute } from "astro";
import { AGENCY, STATIC_CORE_PATHS } from "../data/agency";
import { getInsights, getProjects, getServices } from "../lib/content";
import { LOCALES, localizePath, type Locale } from "../lib/i18n";
import { resolvePublicOrigin } from "../lib/seo";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildUrlBlock(
  origin: string,
  basePath: string,
  availableLocales: Locale[],
): string[] {
  const defaultLocale: Locale = availableLocales.includes("uz")
    ? "uz"
    : availableLocales[0];

  const alternates = [
    ...availableLocales.map((loc) => ({
      hreflang: loc,
      href: `${origin}${localizePath(loc, basePath)}`,
    })),
    {
      hreflang: "x-default",
      href: `${origin}${localizePath(defaultLocale, basePath)}`,
    },
  ];

  const alternateXml = alternates
    .map(
      (alt) =>
        `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`,
    )
    .join("\n");

  return availableLocales.map((loc) => {
    const locUrl = `${origin}${localizePath(loc, basePath)}`;
    return `  <url>
    <loc>${escapeXml(locUrl)}</loc>
    <lastmod>${AGENCY.lastUpdated}</lastmod>
${alternateXml}
  </url>`;
  });
}

export const GET: APIRoute = async ({ url }) => {
  const origin = resolvePublicOrigin(url.origin);

  const [servicesByLoc, projectsByLoc, insightsByLoc] = await Promise.all([
    Promise.all(LOCALES.map(async (loc) => [loc, await getServices(loc)] as const)),
    Promise.all(LOCALES.map(async (loc) => [loc, await getProjects(loc)] as const)),
    Promise.all(LOCALES.map(async (loc) => [loc, await getInsights(loc)] as const)),
  ]);

  const entries: string[] = [];

  for (const staticPath of STATIC_CORE_PATHS) {
    entries.push(...buildUrlBlock(origin, staticPath, [...LOCALES]));
  }

  const addCollectionEntries = (
    prefix: string,
    byLocale: ReadonlyArray<readonly [Locale, Array<{ slug: string }>]>,
  ) => {
    const slugMap = new Map<string, Locale[]>();
    for (const [loc, list] of byLocale) {
      for (const item of list) {
        const current = slugMap.get(item.slug) ?? [];
        if (!current.includes(loc)) current.push(loc);
        slugMap.set(item.slug, current);
      }
    }
    for (const [slug, locales] of slugMap.entries()) {
      entries.push(...buildUrlBlock(origin, `${prefix}/${slug}`, locales));
    }
  };

  addCollectionEntries("/services", servicesByLoc);
  addCollectionEntries("/work", projectsByLoc);
  addCollectionEntries("/insights", insightsByLoc);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
