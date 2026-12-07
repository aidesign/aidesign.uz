import type { APIRoute } from "astro";
import { AGENCY, STATIC_CORE_PATHS } from "../data/agency";
import { getInsights, getProjects, getServices } from "../lib/content";
import { LOCALES, getAlternateUrls, localizePath } from "../lib/i18n";
import { resolvePublicOrigin } from "../lib/seo";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const GET: APIRoute = async ({ url }) => {
  const origin = resolvePublicOrigin(url.origin);
  const [services, projects, insights] = await Promise.all([
    getServices("uz"),
    getProjects("uz"),
    getInsights("uz"),
  ]);

  const canonicalPaths: string[] = [
    ...STATIC_CORE_PATHS,
    ...services.map((s) => `/services/${s.slug}`),
    ...projects.map((p) => `/work/${p.slug}`),
    ...insights.map((i) => `/insights/${i.slug}`),
  ];

  const entries: string[] = [];
  for (const basePath of canonicalPaths) {
    const alternates = getAlternateUrls(origin, basePath);
    const alternateXml = alternates
      .map(
        (alt) =>
          `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`,
      )
      .join("\n");

    for (const locale of LOCALES) {
      const localized = localizePath(locale, basePath);
      const loc = `${origin}${localized === "/" ? "/" : localized}`;
      entries.push(`  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${AGENCY.lastUpdated}</lastmod>
${alternateXml}
  </url>`);
    }
  }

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
