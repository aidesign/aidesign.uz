import type { APIRoute } from "astro";
import { getServices } from "../lib/content";
import { renderServicesMd } from "../lib/llms";
import { resolvePublicOrigin } from "../lib/seo";

export const GET: APIRoute = async ({ url }) => {
  const origin = resolvePublicOrigin(url.origin);
  const services = await getServices("en");

  return new Response(renderServicesMd(origin, services), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
