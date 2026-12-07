import type { MiddlewareHandler } from "astro";

export function applySecurityHeaders(pathname: string, headers: Headers): void {
  if (pathname.startsWith("/_emdash/")) {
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
  const response = await next();
  const mutable = new Response(response.body, response);
  applySecurityHeaders(context.url.pathname, mutable.headers);
  return mutable;
};
