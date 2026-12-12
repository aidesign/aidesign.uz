import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { AGENCY } from "../src/data/agency";
import { getInsights, getProjects, getServices } from "../src/lib/content";
import { renderLlmsFullTxt, renderLlmsTxt, renderServicesMd } from "../src/lib/llms";
import {
  buildBaseGraph,
  buildInsightGraph,
  buildProjectGraph,
  buildServiceGraph,
  serializeJsonLd,
} from "../src/lib/schema";
import { buildSeoMetadata } from "../src/lib/seo";

describe("EmDash resilient content layer", () => {
  it("falls back cleanly to complete trilingual data when EmDash runtime is unavailable or unseeded", async () => {
    const uzServices = await getServices("uz");
    const ruProjects = await getProjects("ru");
    const enInsights = await getInsights("en");

    expect(uzServices).toHaveLength(12);
    expect(ruProjects).toHaveLength(5);
    expect(enInsights).toHaveLength(3);
  });
});

describe("SEO metadata & reciprocal hreflang", () => {
  it("builds self-referencing canonical, locale OG tags, and 4 hreflang alternates", () => {
    const meta = buildSeoMetadata({
      origin: "https://aidesign.uz/",
      pathname: "/en/services/seo-geo-aeo/",
      locale: "en",
      title: "SEO, GEO & AEO Optimization",
      description: "Rank on Google and Yandex and get cited in ChatGPT, Perplexity, and AI Overviews.",
    });

    expect(meta.canonical).toBe("https://aidesign.uz/en/services/seo-geo-aeo");
    expect(meta.ogLocale).toBe("en_US");
    expect(meta.ogAlternateLocales).toEqual(["uz_UZ", "ru_RU"]);
    expect(meta.ogImage).toBe("https://aidesign.uz/og/en/en-services-seo-geo-aeo.png");
    expect(meta.ogImageType).toBe("image/png");
    expect(meta.ogImageWidth).toBe(1200);
    expect(meta.ogImageHeight).toBe(630);
    expect(meta.alternates).toHaveLength(4);
    expect(meta.alternates.find((a) => a.hreflang === "en")?.href).toBe(meta.canonical);
    expect(meta.alternates.find((a) => a.hreflang === "x-default")?.href).toBe(
      "https://aidesign.uz/services/seo-geo-aeo",
    );

    const homeUz = buildSeoMetadata({
      origin: "https://aidesign.uz",
      pathname: "/",
      locale: "uz",
      title: "AIdesign",
      description: "IT agency in Andijan",
      ogSlug: "home-uz",
    });
    expect(homeUz.ogImage).toBe("https://aidesign.uz/og/uz/home.png");
    expect(homeUz.ogImage).not.toContain(".svg");
    expect(homeUz.ogImage).not.toContain("?");

    const serviceRu = buildSeoMetadata({
      origin: "https://aidesign.uz",
      pathname: "/ru/services/odoo-erp",
      locale: "ru",
      title: "Odoo ERP",
      description: "Odoo ERP",
      ogSlug: "service-odoo-erp",
    });
    expect(serviceRu.ogImage).toBe("https://aidesign.uz/og/ru/service-odoo-erp.png");

    const layout = readFileSync(resolve("src/layouts/BaseLayout.astro"), "utf8");
    const emdashHeadIdx = layout.indexOf("<EmDashHead");
    const ogWidthIdx = layout.indexOf('property="og:image:width"');
    const ogTypeIdx = layout.indexOf('property="og:image:type"');
    expect(emdashHeadIdx).toBeGreaterThan(-1);
    expect(ogWidthIdx).toBeGreaterThan(emdashHeadIdx);
    expect(ogTypeIdx).toBeGreaterThan(emdashHeadIdx);
    expect(layout).toContain('property="og:image:secure_url"');
    expect(layout).toContain('name="twitter:image:alt"');
  });
});

describe("SSR JSON-LD @graph schemas", () => {
  it("emits verified Andijan Organization/ProfessionalService without fabricated office hours", () => {
    const graph = buildBaseGraph("https://aidesign.uz", "uz");
    const org = graph["@graph"].find(
      (n) => n["@id"] === "https://aidesign.uz/#organization",
    ) as Record<string, unknown>;

    expect(org).toBeDefined();
    expect(org.name).toBe("AIdesign");
    expect(org.telephone).toBe("+998 88 900 02 03");
    expect(org.openingHoursSpecification).toBeUndefined();
    expect((org.geo as Record<string, unknown>).latitude).toBe(40.7821);
    expect(
      ((org.hasOfferCatalog as Record<string, unknown>).itemListElement as unknown[]).length,
    ).toBe(12);
  });

  it("emits Service, FAQPage, and BreadcrumbList on service detail pages", async () => {
    const [odoo] = (await getServices("en")).filter((s) => s.slug === "odoo-erp");
    const graph = buildServiceGraph("https://aidesign.uz", "en", odoo);
    const types = graph["@graph"].map((n) => n["@type"]);

    expect(types).toContain("Service");
    expect(types).toContain("FAQPage");
    expect(types).toContain("BreadcrumbList");
  });

  it("emits CreativeWork on project pages and FAQPage/BreadcrumbList on insights without colliding with EmDash WebSite/BlogPosting", async () => {
    const [rekap] = (await getProjects("en")).filter((p) => p.slug === "rekap-ai");
    const [guide] = await getInsights("en");

    const baseGraph = buildBaseGraph("https://aidesign.uz", "en");
    expect(baseGraph["@graph"].map((n) => n["@type"])).not.toContain("WebSite");

    const projectGraph = buildProjectGraph("https://aidesign.uz", "en", rekap);
    const insightGraph = buildInsightGraph("https://aidesign.uz", "en", guide);

    expect(projectGraph["@graph"].map((n) => n["@type"])).toContain("CreativeWork");
    expect(insightGraph["@graph"].map((n) => n["@type"])).toContain("FAQPage");
    expect(insightGraph["@graph"].map((n) => n["@type"])).not.toContain("Article");

    const serialized = serializeJsonLd({
      "@context": "https://schema.org",
      "@graph": [{ name: "</script><script>alert(1)</script>" }],
    });
    expect(serialized).not.toContain("</script>");
    expect(serialized).toContain("\\u003c/script\\u003e");
  });
});

describe("GEO / AEO machine-readable endpoints", () => {
  it("renders complete /llms.txt, /llms-full.txt, and /services.md with all 12 services and 5 projects", async () => {
    const services = await getServices("en");
    const projects = await getProjects("en");
    const insights = await getInsights("en");

    const llms = renderLlmsTxt("https://aidesign.uz");
    const full = renderLlmsFullTxt("https://aidesign.uz", { services, projects, insights });
    const servicesMd = renderServicesMd("https://aidesign.uz", services);

    expect(llms).toContain("# AIdesign");
    expect(llms).toContain("Andijan, Uzbekistan");
    expect(llms).toContain("https://aidesign.uz/services/odoo-erp");
    expect(llms).toContain("https://aidesign.uz/services/chatgpt-ads");

    for (const s of services) {
      expect(full).toContain(s.title);
      expect(servicesMd).toContain(s.title);
    }
    for (const p of projects) {
      expect(full).toContain(p.title);
    }
  });

  it("wires Google Tag Manager (GTM-K2SWP5NB) cleanly in BaseLayout and pushes privacy-safe generate_lead events", () => {
    expect(AGENCY.gtmId).toBe("GTM-K2SWP5NB");
    const layout = readFileSync(resolve("src/layouts/BaseLayout.astro"), "utf8");
    expect(layout).toContain("https://www.googletagmanager.com/gtm.js?id=${AGENCY.gtmId}");
    expect(layout).toContain("https://www.googletagmanager.com/ns.html?id=${AGENCY.gtmId}");
    expect(layout).toContain("window.dataLayer = window.dataLayer || []");
    expect(layout).toContain('gtag("js", new Date())');

    const wizard = readFileSync(
      resolve("src/components/islands/ProjectBriefWizard.tsx"),
      "utf8",
    );
    expect(wizard).toContain('event: "generate_lead"');
    expect(wizard).toContain("window.dataLayer");
  });
});
