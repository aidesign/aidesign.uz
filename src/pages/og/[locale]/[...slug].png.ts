import type { APIRoute } from "astro";
import { isLocale, type Locale } from "../../../lib/i18n";

interface AssetsEnv {
  ASSETS?: {
    fetch: (input: RequestInfo | URL) => Promise<Response>;
  };
}

export const GET: APIRoute = async ({ params, url }) => {
  const locale: Locale = isLocale(params.locale) ? params.locale : "uz";
  const fallbackUrl = new URL(`/og/${locale}/home.png`, url.origin);

  try {
    const mod = (await import("cloudflare:workers")) as { env?: AssetsEnv };
    if (mod.env?.ASSETS) {
      const assetRes = await mod.env.ASSETS.fetch(new Request(fallbackUrl));
      if (assetRes.ok) {
        return new Response(assetRes.body, {
          status: 200,
          headers: {
            "Content-Type": "image/png",
            "Cache-Control": "public, max-age=3600",
          },
        });
      }
    }
  } catch {
    // Fall through to 302 redirect when ASSETS binding is unavailable outside Workers runtime
  }

  return new Response(null, {
    status: 302,
    headers: {
      Location: fallbackUrl.pathname,
      "Cache-Control": "public, max-age=3600",
    },
  });
};
