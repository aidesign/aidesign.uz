import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { AGENCY, PILLARS } from "../src/data/agency";
import { INSIGHTS_DATA } from "../src/data/insights";
import { PROJECTS_DATA } from "../src/data/projects";
import { SERVICES_DATA } from "../src/data/services";
import {
  DEFAULT_LOCALE,
  LOCALES,
  getAlternateUrls,
  localizePath,
  stripLocalePrefix,
} from "../src/lib/i18n";

describe("i18n path routing", () => {
  it("keeps default uz locale unprefixed and prefixes ru and en", () => {
    expect(DEFAULT_LOCALE).toBe("uz");
    expect(LOCALES).toEqual(["uz", "ru", "en"]);
    expect(localizePath("uz", "/")).toBe("/");
    expect(localizePath("uz", "/services/odoo-erp")).toBe("/services/odoo-erp");
    expect(localizePath("ru", "/")).toBe("/ru");
    expect(localizePath("ru", "/services/odoo-erp")).toBe("/ru/services/odoo-erp");
    expect(localizePath("en", "/work/rekap-ai")).toBe("/en/work/rekap-ai");
  });

  it("strips locale prefixes cleanly back to canonical route path", () => {
    expect(stripLocalePrefix("/")).toBe("/");
    expect(stripLocalePrefix("/ru")).toBe("/");
    expect(stripLocalePrefix("/ru/")).toBe("/");
    expect(stripLocalePrefix("/en/services/seo-geo-aeo/")).toBe("/services/seo-geo-aeo");
    expect(stripLocalePrefix("/work/veya-yachts")).toBe("/work/veya-yachts");
  });

  it("generates reciprocal hreflang alternates including x-default", () => {
    const alts = getAlternateUrls("https://aidesign.uz", "/ru/services/odoo-erp");
    expect(alts).toEqual([
      { hreflang: "uz", href: "https://aidesign.uz/services/odoo-erp" },
      { hreflang: "ru", href: "https://aidesign.uz/ru/services/odoo-erp" },
      { hreflang: "en", href: "https://aidesign.uz/en/services/odoo-erp" },
      { hreflang: "x-default", href: "https://aidesign.uz/services/odoo-erp" },
    ]);
  });
});

describe("Verified agency catalog & zero-slop data integrity", () => {
  it("pins verified Andijan NAP and AIdesign brand metadata", () => {
    expect(AGENCY.brandName).toBe("AIdesign");
    expect(AGENCY.operatorName).toBe("AIdesign / Baxtiyorjon Sobirjonov");
    expect(AGENCY.phone).toBe("+998 88 900 02 03");
    expect(AGENCY.email).toBe("hello@aidesign.uz");
    expect(AGENCY.leadDestinationEmail).toBe("baxtiyorjonsobirjonov@gmail.com");
    expect(AGENCY.address.street).toContain("Bepayon");
    expect(AGENCY.address.city).toBe("Andijon");
    expect(AGENCY.coordinates).toEqual({ lat: 40.7821, lng: 72.3442 });
    expect(PILLARS).toHaveLength(4);
  });

  it("contains all 12 required services across 4 pillars in uz, ru, and en", () => {
    expect(SERVICES_DATA).toHaveLength(12);
    const slugs = SERVICES_DATA.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(12);

    for (const requiredSlug of [
      "custom-web-webflow",
      "web-apps-telegram-bots",
      "mobile-apps",
      "odoo-erp",
      "crm-erp",
      "ai-automation",
      "brand-strategy-identity",
      "ux-ui-design",
      "seo-geo-aeo",
      "chatgpt-ads",
      "google-ads",
      "meta-ads-smm",
    ]) {
      expect(slugs).toContain(requiredSlug);
    }

    for (const service of SERVICES_DATA) {
      for (const locale of LOCALES) {
        const copy = service.locales[locale];
        expect(copy.title.trim().length).toBeGreaterThan(3);
        expect(copy.answerSummary.trim().length).toBeGreaterThan(60);
        expect(copy.deliverables.length).toBeGreaterThanOrEqual(4);
        expect(copy.comparisonRows.length).toBeGreaterThanOrEqual(3);
        expect(copy.processSteps.length).toBeGreaterThanOrEqual(3);
        expect(copy.faqs.length).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it("contains exactly 5 verified real portfolio projects and 3 authoritative insights with zero template artifacts", () => {
    expect(PROJECTS_DATA).toHaveLength(5);
    expect(PROJECTS_DATA.map((p) => p.slug)).toEqual([
      "tores-ai-dubai",
      "rekap-ai",
      "veya-yachts",
      "10101-art",
      "boxberry-franchise",
    ]);
    expect(INSIGHTS_DATA).toHaveLength(3);

    const serialized = JSON.stringify({ PROJECTS_DATA, SERVICES_DATA, INSIGHTS_DATA }).toLowerCase();
    expect(serialized).not.toContain("lorem ipsum");
    expect(serialized).not.toContain("tommaso borghi");
    expect(serialized).not.toContain("196/03");
    expect(serialized).not.toContain("ciao!");
  });

  it("generates a valid EmDash v1 seed/seed.json with uz source rows ordered before ru/en translations", () => {
    const seed = JSON.parse(readFileSync(resolve("seed/seed.json"), "utf8"));
    expect(seed.version).toBe("1");
    expect(seed.defaultLocale).toBe("uz");
    expect(seed.content.services).toHaveLength(36);
    expect(seed.content.projects).toHaveLength(15);
    expect(seed.content.insights).toHaveLength(9);

    for (const colName of ["services", "projects", "insights"] as const) {
      const seen = new Set<string>();
      for (const entry of seed.content[colName]) {
        if (entry.translationOf) {
          expect(seen.has(entry.translationOf)).toBe(true);
        }
        seen.add(entry.id);
      }
    }

    expect(seed.redirects).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ source: "/eyecan", destination: "/work", status: 301 }),
        expect.objectContaining({ source: "/resources", destination: "/insights", status: 301 }),
      ]),
    );

    const systemCols = new Set([
      "id",
      "slug",
      "status",
      "locale",
      "translation_group",
      "created_at",
      "updated_at",
      "published_at",
    ]);
    for (const col of seed.collections) {
      for (const field of col.fields) {
        expect(
          systemCols.has(field.slug),
          `Collection "${col.slug}" declares reserved system column "${field.slug}"`,
        ).toBe(false);
      }
    }
  });
});
