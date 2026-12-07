import type { APIRoute } from "astro";
import { AGENCY } from "../data/agency";
import { resolvePublicOrigin } from "../lib/seo";

export const GET: APIRoute = ({ url }) => {
  const origin = resolvePublicOrigin(url.origin);
  const lastmod = `${AGENCY.lastUpdated}T00:00:00Z`;

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${origin}/sitemap-pages.xml</loc>
    <lastmod>${lastmod}</lastmod>
  </sitemap>
</sitemapindex>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
