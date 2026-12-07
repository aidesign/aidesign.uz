import cloudflare from "@astrojs/cloudflare";
import { cacheCloudflare } from "@astrojs/cloudflare/cache";
import react from "@astrojs/react";
import { d1, r2 } from "@emdash-cms/cloudflare";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import emdash from "emdash/astro";

export default defineConfig({
  output: "server",
  site: "https://aidesign.uz",
  adapter: cloudflare(),
  cache: {
    provider: cacheCloudflare(),
  },
  routeRules: {
    "/": { maxAge: 300, swr: 86400 },
    "/ru": { maxAge: 300, swr: 86400 },
    "/en": { maxAge: 300, swr: 86400 },
    "/services/[...slug]": { maxAge: 300, swr: 86400 },
    "/ru/services/[...slug]": { maxAge: 300, swr: 86400 },
    "/en/services/[...slug]": { maxAge: 300, swr: 86400 },
    "/work/[...slug]": { maxAge: 300, swr: 86400 },
    "/ru/work/[...slug]": { maxAge: 300, swr: 86400 },
    "/en/work/[...slug]": { maxAge: 300, swr: 86400 },
    "/insights/[...slug]": { maxAge: 300, swr: 86400 },
    "/ru/insights/[...slug]": { maxAge: 300, swr: 86400 },
    "/en/insights/[...slug]": { maxAge: 300, swr: 86400 },
    "/about": { maxAge: 600, swr: 86400 },
    "/ru/about": { maxAge: 600, swr: 86400 },
    "/en/about": { maxAge: 600, swr: 86400 },
    "/process": { maxAge: 600, swr: 86400 },
    "/ru/process": { maxAge: 600, swr: 86400 },
    "/en/process": { maxAge: 600, swr: 86400 },
    "/privacy": { maxAge: 3600, swr: 86400 },
    "/ru/privacy": { maxAge: 3600, swr: 86400 },
    "/en/privacy": { maxAge: 3600, swr: 86400 },
    "/llms.txt": { maxAge: 600, swr: 86400 },
    "/llms-full.txt": { maxAge: 600, swr: 86400 },
    "/services.md": { maxAge: 600, swr: 86400 },
  },
  i18n: {
    defaultLocale: "uz",
    locales: ["uz", "ru", "en"],
    fallback: {
      ru: "uz",
      en: "uz",
    },
  },
  image: {
    layout: "constrained",
    responsiveStyles: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    react(),
    emdash({
      database: d1({ binding: "DB", session: "auto", coalesce: true }),
      storage: r2({ binding: "MEDIA" }),
      toolbar: "client",
    }),
  ],
  devToolbar: { enabled: false },
});
