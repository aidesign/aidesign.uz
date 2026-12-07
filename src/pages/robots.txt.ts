import type { APIRoute } from "astro";
import { resolvePublicOrigin } from "../lib/seo";

export const GET: APIRoute = ({ url }) => {
  const origin = resolvePublicOrigin(url.origin);
  const body = `# AIdesign (aidesign.uz) Crawler & AI Discovery Policy
User-agent: *
Allow: /
Disallow: /_emdash/
Disallow: /api/

# Search & AI Answer Discovery Crawlers (Explicitly Welcomed)
User-agent: Googlebot
Allow: /

User-agent: Yandex
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: meta-webindexer
Allow: /

# Machine-readable AI discovery
# ${origin}/llms.txt
# ${origin}/llms-full.txt
# ${origin}/services.md

Sitemap: ${origin}/sitemap.xml
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
