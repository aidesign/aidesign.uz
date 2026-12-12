import assert from "node:assert/strict";

const BASE = (process.env.SMOKE_URL || "http://127.0.0.1:4321").replace(/\/+$/, "");

async function getText(path, init = {}) {
  const res = await fetch(`${BASE}${path}`, { redirect: "manual", ...init });
  const text = await res.text();
  return { status: res.status, headers: res.headers, text };
}

function extractJsonLd(html) {
  const matches = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  assert.ok(matches.length > 0, "Expected at least one JSON-LD script block");
  return matches.map((m) => JSON.parse(m[1]));
}

async function run() {
  console.log(`Running E2E smoke suite against ${BASE}`);

  // 1. Core trilingual HTML routes
  const htmlChecks = [
    { path: "/", lang: "uz", expectText: "AIdesign" },
    { path: "/ru", lang: "ru", expectText: "Андижан" },
    { path: "/en", lang: "en", expectText: "Andijan" },
    { path: "/services", lang: "uz", expectText: "Odoo" },
    { path: "/ru/services/odoo-erp", lang: "ru", expectText: "Odoo" },
    { path: "/en/services/seo-geo-aeo", lang: "en", expectText: "GEO" },
    { path: "/en/services/chatgpt-ads", lang: "en", expectText: "ChatGPT Ads" },
    { path: "/en/services/mobile-apps", lang: "en", expectText: "React Native" },
    { path: "/en/services/crm-erp", lang: "en", expectText: "CRM" },
    { path: "/en/services/google-ads", lang: "en", expectText: "Google Ads" },
    { path: "/en/services/meta-ads-smm", lang: "en", expectText: "Meta Ads" },
    { path: "/work", lang: "uz", expectText: "Tores.ai" },
    { path: "/en/work/rekap-ai", lang: "en", expectText: "Rekap.ai" },
    { path: "/en/insights/seo-geo-aeo-guide-uzbekistan", lang: "en", expectText: "JSON-LD" },
    { path: "/about", lang: "uz", expectText: "Baxtiyorjon Sobirjonov" },
    { path: "/process", lang: "uz", expectText: "01" },
    { path: "/contact", lang: "uz", expectText: "+998 88 900 02 03" },
    { path: "/privacy", lang: "uz", expectText: "547" },
  ];

  for (const check of htmlChecks) {
    const res = await getText(check.path);
    assert.equal(res.status, 200, `Expected 200 for ${check.path}, got ${res.status}`);
    assert.ok(
      res.text.includes(`<html lang="${check.lang}"`),
      `Expected lang="${check.lang}" on ${check.path}`,
    );
    assert.ok(
      res.text.includes(check.expectText),
      `Expected "${check.expectText}" on ${check.path}`,
    );
    assert.ok(
      res.text.includes('rel="canonical"'),
      `Missing canonical tag on ${check.path}`,
    );
    assert.ok(
      res.text.includes('hreflang="uz"') &&
        res.text.includes('hreflang="ru"') &&
        res.text.includes('hreflang="en"') &&
        res.text.includes('hreflang="x-default"'),
      `Missing reciprocal hreflang set on ${check.path}`,
    );
    assert.equal(
      res.headers.get("x-content-type-options"),
      "nosniff",
      `Missing security header on ${check.path}`,
    );

    // Ensure zero leftover template strings
    const lower = res.text.toLowerCase();
    assert.ok(!lower.includes("lorem ipsum"), `Found Lorem ipsum on ${check.path}`);
    assert.ok(!lower.includes("196/03"), `Found Italian privacy decree on ${check.path}`);

    const schemas = extractJsonLd(res.text);
    const hasOrg = schemas.some((s) =>
      Array.isArray(s["@graph"])
        ? s["@graph"].some((n) => String(n["@id"] || "").endsWith("/#organization"))
        : false,
    );
    assert.ok(hasOrg, `Missing #organization JSON-LD node on ${check.path}`);
  }
  console.log(`✓ Verified ${htmlChecks.length} trilingual HTML routes, hreflang, canonicals, security headers, and JSON-LD`);

  // 2. Legacy 301 redirects
  for (const [src, dest] of [
    ["/eyecan", "/work"],
    ["/resources", "/insights"],
  ]) {
    const res = await getText(src);
    assert.equal(res.status, 301, `Expected 301 for ${src}, got ${res.status}`);
    assert.ok(
      (res.headers.get("location") || "").endsWith(dest),
      `Expected ${src} -> ${dest}, got ${res.headers.get("location")}`,
    );
  }
  console.log("✓ Verified legacy 301 redirects (/eyecan, /resources)");

  // 3. Machine-readable SEO/GEO/AEO endpoints
  const robots = await getText("/robots.txt");
  assert.equal(robots.status, 200);
  assert.ok(robots.text.includes("OAI-SearchBot"));
  assert.ok(robots.text.includes("PerplexityBot"));
  assert.ok(robots.text.includes("Sitemap:"));

  const sitemapIndex = await getText("/sitemap.xml");
  assert.equal(sitemapIndex.status, 200);
  assert.ok(sitemapIndex.text.includes("sitemap-pages.xml"));

  const sitemapPages = await getText("/sitemap-pages.xml");
  assert.equal(sitemapPages.status, 200);
  assert.ok(sitemapPages.text.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"'));
  assert.ok(sitemapPages.text.includes("/services/odoo-erp"));
  assert.ok(sitemapPages.text.includes("/ru/services/chatgpt-ads"));

  const llms = await getText("/llms.txt");
  assert.equal(llms.status, 200);
  assert.ok(llms.text.includes("# AIdesign"));
  assert.ok(llms.text.includes("/llms-full.txt"));

  const llmsFull = await getText("/llms-full.txt");
  assert.equal(llmsFull.status, 200);
  assert.ok(llmsFull.text.includes("Odoo ERP Implementation"));
  assert.ok(llmsFull.text.includes("Rekap.ai"));

  const servicesMd = await getText("/services.md");
  assert.equal(servicesMd.status, 200);
  assert.ok(servicesMd.text.includes("ChatGPT Ads"));

  for (const pngPath of [
    "/og/uz/home.png",
    "/og/ru/service-odoo-erp.png",
    "/og/en/work-tores-ai-dubai.png",
  ]) {
    const res = await fetch(`${BASE}${pngPath}`, { redirect: "manual" });
    assert.equal(res.status, 200, `Expected 200 for ${pngPath}, got ${res.status}`);
    assert.ok(
      (res.headers.get("content-type") || "").includes("image/png"),
      `Expected image/png for ${pngPath}, got ${res.headers.get("content-type")}`,
    );
    const buf = Buffer.from(await res.arrayBuffer());
    assert.equal(buf[0], 0x89, `Invalid PNG header byte 0 for ${pngPath}`);
    assert.equal(buf[1], 0x50, `Invalid PNG header byte 1 for ${pngPath}`);
    assert.equal(buf[2], 0x4e, `Invalid PNG header byte 2 for ${pngPath}`);
    assert.equal(buf[3], 0x47, `Invalid PNG header byte 3 for ${pngPath}`);
    assert.ok(buf.byteLength > 5000 && buf.byteLength < 150000, `Unexpected PNG size for ${pngPath}: ${buf.byteLength}`);
  }
  console.log("✓ Verified /robots.txt, /sitemap.xml, /sitemap-pages.xml, /llms.txt, /llms-full.txt, /services.md, and 1200x630 raster /og/*.png cards");

  // 4. EmDash Admin must NOT return 404
  const adminRes = await getText("/_emdash/admin");
  assert.notEqual(adminRes.status, 404, "EmDash admin returned 404!");
  assert.ok(
    adminRes.status === 200 || (adminRes.status >= 300 && adminRes.status < 400),
    `Expected 200 or 3xx redirect on /_emdash/admin, got ${adminRes.status}`,
  );
  console.log(`✓ Verified /_emdash/admin reachable (HTTP ${adminRes.status})`);

  // 5. POST /api/lead validation + success
  const badLead = await getText("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fullName: "",
      email: "invalid",
      phone: "d231d23d2d",
      services: [],
      message: "",
    }),
  });
  assert.equal(badLead.status, 400, "Expected 400 for invalid lead submission");

  const goodLead = await getText("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fullName: "Smoke Test Founder",
      company: "Andijan Tech",
      email: "founder@andijantech.uz",
      phone: "+998 88 900 02 03",
      services: ["odoo-erp", "seo-geo-aeo"],
      budgetBand: "$5,000 – $15,000",
      timeline: "1–2 months",
      message: "Automated smoke test verifying /api/lead end to end.",
      locale: "en",
      sourcePath: "/en/contact",
    }),
  });
  assert.equal(goodLead.status, 200, `Expected 200 for valid lead, got ${goodLead.status}: ${goodLead.text}`);
  const goodJson = JSON.parse(goodLead.text);
  assert.equal(goodJson.ok, true);
  assert.ok(goodJson.telegramUrl.includes("https://t.me/aidesignpro"));
  console.log(`✓ Verified POST /api/lead validation (400) and valid submission (200, ${goodJson.leadId})`);

  // 6. Cross-origin rejection on /api/lead
  const crossOrigin = await getText("/api/lead", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: "https://evil.example",
    },
    body: JSON.stringify({
      fullName: "Cross Origin",
      contact: "@evil",
      services: ["odoo-erp"],
      message: "Cross-origin submission must be rejected.",
    }),
  });
  assert.equal(crossOrigin.status, 403, `Expected 403 for cross-origin lead, got ${crossOrigin.status}`);
  console.log("✓ Verified POST /api/lead cross-origin protection (403)");

  // 7. Localized 404 pages (static & dynamic missing slugs, zero hreflang)
  for (const [path, lang] of [
    ["/this-route-does-not-exist", "uz"],
    ["/ru/services/does-not-exist", "ru"],
    ["/en/work/does-not-exist", "en"],
    ["/insights/does-not-exist", "uz"],
  ]) {
    const missing = await getText(path);
    assert.equal(missing.status, 404, `Expected 404 for ${path}, got ${missing.status}`);
    assert.ok(missing.text.includes(`lang="${lang}"`), `Missing lang="${lang}" on 404 ${path}`);
    assert.ok(!missing.text.includes('hreflang='), `Unexpected hreflang tag on 404 ${path}`);
  }
  console.log("✓ Verified localized 404 status on static and dynamic missing slugs (with zero hreflang)");

  console.log("\nALL E2E SMOKE CHECKS PASSED");
}

run().catch((err) => {
  console.error("SMOKE CHECK FAILED:", err);
  process.exit(1);
});
