import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { applySecurityHeaders, getCanonicalRedirectUrl } from "../src/middleware";

function stripJsonComments(input: string): string {
  return input
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/,(\s*[}\]])/g, "$1");
}

describe("Cloudflare, EmDash & Astro configuration", () => {
  it("configures wrangler.jsonc with D1, R2, KV, Durable Objects, observability, cron, and canonical EMDASH_SITE_URL", () => {
    const raw = readFileSync(resolve("wrangler.jsonc"), "utf8");
    const cfg = JSON.parse(stripJsonComments(raw));

    expect(cfg.name).toBe("aidesign-uz");
    expect(cfg.main).toBe("./src/worker.ts");
    expect(cfg.compatibility_date).toBe("2026-12-01");
    expect(cfg.compatibility_flags).toContain("nodejs_compat");
    expect(cfg.observability?.enabled).toBe(true);
    expect(cfg.observability?.traces?.enabled).toBe(true);
    expect(cfg.d1_databases?.[0]?.binding).toBe("DB");
    expect(cfg.d1_databases?.[0]?.database_name).toBe("aidesign-uz");
    expect(cfg.r2_buckets?.[0]?.binding).toBe("MEDIA");
    expect(cfg.r2_buckets?.[0]?.bucket_name).toBe("aidesign-uz-media");
    expect(cfg.send_email?.[0]).toEqual({
      name: "LEAD_EMAIL",
      destination_address: "baxtiyorjonsobirjonov@gmail.com",
    });
    expect(cfg.durable_objects?.bindings?.[0]).toEqual({
      name: "EMDASH_ROOMS",
      class_name: "EmDashRoom",
    });
    expect(cfg.triggers?.crons).toContain("* * * * *");
    expect(cfg.workers_dev).toBe(true);
    expect(cfg.routes).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ pattern: "aidesign.uz", custom_domain: true }),
        expect.objectContaining({ pattern: "www.aidesign.uz", custom_domain: true }),
      ]),
    );
    expect(cfg.vars?.EMDASH_SITE_URL).toBe("https://aidesign.uz");
  });

  it("configures astro.config.mjs with unprefixed defaultLocale uz, trilingual locales, cacheCloudflare, rest-param routeRules (no /** globs), Tailwind v4, React, and EmDash", () => {
    const src = readFileSync(resolve("astro.config.mjs"), "utf8");
    expect(src).toContain('defaultLocale: "uz"');
    expect(src).toContain('locales: ["uz", "ru", "en"]');
    expect(src).not.toContain("prefixDefaultLocale: true");
    expect(src).not.toContain("prefix-always");
    expect(src).not.toContain("/**");
    expect(src).toContain('"/services/[...slug]"');
    expect(src).toContain("cacheCloudflare()");
    expect(src).toContain("tailwindcss()");
    expect(src).toContain('toolbar: "client"');
    expect(src).toContain('output: "server"');
  });

  it("re-exports EmDashWorker entrypoint and Durable Object classes from src/worker.ts", () => {
    const src = readFileSync(resolve("src/worker.ts"), "utf8");
    expect(src).toContain("EmDashWorker as default");
    expect(src).toContain("EmDashRoom");
    expect(src).toContain("EmDashRoomSite");
    expect(src).toContain("PluginBridge");
    expect(src).toContain("@emdash-cms/cloudflare/worker");
  });
});

describe("Security header middleware", () => {
  it("applies hardened headers on public pages", () => {
    const headers = new Headers();
    applySecurityHeaders("/services/odoo-erp", headers);

    expect(headers.get("X-Content-Type-Options")).toBe("nosniff");
    expect(headers.get("Referrer-Policy")).toBe("strict-origin-when-cross-origin");
    expect(headers.get("Permissions-Policy")).toContain("camera=()");
    expect(headers.get("X-Frame-Options")).toBe("SAMEORIGIN");
  });

  it("skips modifying headers on /_emdash/* admin and API routes", () => {
    const headers = new Headers();
    applySecurityHeaders("/_emdash/admin", headers);
    expect(headers.get("X-Frame-Options")).toBeNull();
    expect(headers.get("Permissions-Policy")).toBeNull();
  });

  it("forces no-store cache headers on 5xx responses and redirects www.aidesign.uz to apex", () => {
    const headers = new Headers();
    applySecurityHeaders("/", headers, 503);
    expect(headers.get("Cache-Control")).toBe("no-store");
    expect(headers.get("Cloudflare-CDN-Cache-Control")).toBe("no-store");

    expect(
      getCanonicalRedirectUrl(new URL("https://www.aidesign.uz/ru/services/odoo-erp?ref=1")),
    ).toBe("https://aidesign.uz/ru/services/odoo-erp?ref=1");
    expect(getCanonicalRedirectUrl(new URL("https://aidesign.uz/"))).toBeNull();
  });
});
