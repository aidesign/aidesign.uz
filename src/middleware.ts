import type { MiddlewareHandler } from "astro";

function isEmDashPath(pathname: string): boolean {
  return pathname === "/_emdash" || pathname.startsWith("/_emdash/");
}

export function getCanonicalRedirectUrl(url: URL): string | null {
  if (url.hostname.toLowerCase() === "www.aidesign.uz") {
    return `https://aidesign.uz${url.pathname}${url.search}`;
  }
  return null;
}

export function applySecurityHeaders(
  pathname: string,
  headers: Headers,
  status = 200,
): void {
  if (status >= 500) {
    headers.set("Cache-Control", "no-store");
    headers.set("Cloudflare-CDN-Cache-Control", "no-store");
  }

  if (isEmDashPath(pathname)) {
    return;
  }

  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  );
  headers.set("X-Frame-Options", "SAMEORIGIN");
}

export const onRequest: MiddlewareHandler = async (context, next) => {
  const canonicalRedirect = getCanonicalRedirectUrl(context.url);
  if (canonicalRedirect) {
    return new Response(null, {
      status: 301,
      headers: {
        Location: canonicalRedirect,
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  if (isEmDashPath(context.url.pathname)) {
    return next();
  }

  const response = await next();
  try {
    applySecurityHeaders(context.url.pathname, response.headers, response.status);
    return response;
  } catch {
    const mutable = new Response(response.body, response);
    applySecurityHeaders(context.url.pathname, mutable.headers, mutable.status);
    return mutable;
  }
};
