import type { MiddlewareHandler } from "astro";

function isEmDashPath(pathname: string): boolean {
  return pathname === "/_emdash" || pathname.startsWith("/_emdash/");
}

export function applySecurityHeaders(pathname: string, headers: Headers): void {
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
  if (isEmDashPath(context.url.pathname)) {
    return next();
  }

  const response = await next();
  try {
    applySecurityHeaders(context.url.pathname, response.headers);
    return response;
  } catch {
    const mutable = new Response(response.body, response);
    applySecurityHeaders(context.url.pathname, mutable.headers);
    return mutable;
  }
};
