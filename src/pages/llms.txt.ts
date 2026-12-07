import type { APIRoute } from "astro";
import { renderLlmsTxt } from "../lib/llms";
import { resolvePublicOrigin } from "../lib/seo";

export const GET: APIRoute = ({ url }) => {
  const origin = resolvePublicOrigin(url.origin);
  return new Response(renderLlmsTxt(origin), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
