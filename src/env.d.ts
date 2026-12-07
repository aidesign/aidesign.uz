/// <reference types="astro/client" />

declare module "cloudflare:workers" {
  export const env: Record<string, unknown>;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown> | IArguments>;
    gtag?: (...args: unknown[]) => void;
  }
}

export {};
