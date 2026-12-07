import type { APIRoute } from "astro";
import { getInsights, getProjects, getServices } from "../lib/content";
import { renderLlmsFullTxt } from "../lib/llms";
import { resolvePublicOrigin } from "../lib/seo";

export const GET: APIRoute = async ({ url }) => {
  const origin = resolvePublicOrigin(url.origin);
  const [services, projects, insights] = await Promise.all([
    getServices("en"),
    getProjects("en"),
    getInsights("en"),
  ]);

  return new Response(renderLlmsFullTxt(origin, { services, projects, insights }), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
