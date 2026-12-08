import { describe, expect, it, vi } from "vitest";
import {
  buildLeadEmailPayload,
  buildTelegramHandoffUrl,
  processLeadSubmission,
  validateLeadPayload,
} from "../src/lib/lead";

describe("Lead brief validation & /api/lead processing", () => {
  it("accepts a valid agency brief and returns leadId + prefilled Telegram URL", async () => {
    const saveToD1 = vi.fn(async () => {});
    const notifyTelegram = vi.fn(async () => {});

    const res = await processLeadSubmission(
      {
        fullName: "Azizbek Karimov",
        company: "Fergana Textile Group",
        contact: "+998 90 123 45 67",
        services: ["odoo-erp", "seo-geo-aeo"],
        budgetBand: "$5k-$15k",
        timeline: "1-2 months",
        message: "Need Odoo ERP for warehouse + SEO/GEO for export catalog.",
        locale: "uz",
        sourcePath: "/contact",
        website: "",
      },
      { saveToD1, notifyTelegram },
    );

    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(res.body.leadId).toMatch(/^lead_/);
    expect(res.body.telegramUrl).toContain("https://t.me/aidesignpro");
    expect(saveToD1).toHaveBeenCalledTimes(1);
    expect(notifyTelegram).toHaveBeenCalledTimes(1);
  });

  it("rejects missing required fields and unknown service slugs with structured 400 fieldErrors", () => {
    const result = validateLeadPayload({
      fullName: "",
      contact: "x",
      services: ["nonexistent-service"],
      message: "a".repeat(2500),
    });

    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.fieldErrors.fullName).toBeDefined();
      expect(result.fieldErrors.contact).toBeDefined();
      expect(result.fieldErrors.services).toBeDefined();
      expect(result.fieldErrors.message).toBeDefined();
    }
  });

  it("silently absorbs honeypot bot submissions without touching D1 or Telegram", async () => {
    const saveToD1 = vi.fn(async () => {});
    const notifyTelegram = vi.fn(async () => {});

    const res = await processLeadSubmission(
      {
        fullName: "Bot Name",
        contact: "bot@spam.invalid",
        services: ["google-ads"],
        message: "Buy cheap links",
        website: "https://spam.example",
      },
      { saveToD1, notifyTelegram },
    );

    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(saveToD1).not.toHaveBeenCalled();
    expect(notifyTelegram).not.toHaveBeenCalled();
  });

  it("rejects oversized name/contact fields instead of silently truncating", () => {
    const res = validateLeadPayload({
      fullName: "A".repeat(150),
      contact: "B".repeat(200),
      services: ["odoo-erp"],
      message: "Valid project summary with enough detail.",
    });
    expect(res.valid).toBe(false);
    if (!res.valid) {
      expect(res.fieldErrors.fullName).toBeDefined();
      expect(res.fieldErrors.contact).toBeDefined();
    }
  });

  it("returns 503 when every configured delivery backend fails instead of faking success", async () => {
    const saveToD1 = vi.fn(async () => {
      throw new Error("D1 unavailable");
    });
    const notifyTelegram = vi.fn(async () => {
      throw new Error("Telegram HTTP 500");
    });

    const res = await processLeadSubmission(
      {
        fullName: "Madina Rustamova",
        contact: "@madina_ceo",
        services: ["mobile-apps", "meta-ads-smm"],
        message: "Launching a delivery app in Andijan.",
        locale: "ru",
      },
      { saveToD1, notifyTelegram },
    );

    expect(res.status).toBe(503);
    expect(res.body.ok).toBe(false);
  });

  it("succeeds if D1 fails when Telegram delivery succeeds", async () => {
    const saveToD1 = vi.fn(async () => {
      throw new Error("no such table: ec_leads");
    });
    const notifyTelegram = vi.fn(async () => {});

    const res = await processLeadSubmission(
      {
        fullName: "Madina Rustamova",
        contact: "@madina_ceo",
        services: ["mobile-apps", "meta-ads-smm"],
        message: "Launching a delivery app in Andijan.",
        locale: "ru",
      },
      { saveToD1, notifyTelegram },
    );

    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(notifyTelegram).toHaveBeenCalledTimes(1);
    expect(buildTelegramHandoffUrl(res.validated!)).toContain("https://t.me/aidesignpro");
  });

  it("delivers form briefs to Gmail via Cloudflare Email Service with escaped HTML, plain text, and safe Reply-To", async () => {
    const notifyEmail = vi.fn(async () => {});
    const res = await processLeadSubmission(
      {
        fullName: "Dilshod <CTO>\r\nInject",
        company: "Andijan Logistics",
        contact: "dilshod@company.uz",
        services: ["odoo-erp", "crm-erp"],
        budgetBand: "$10,000+",
        timeline: "2 months",
        message: "We need <script>alert(1)</script> Odoo ERP & warehouse sync.",
        locale: "en",
        sourcePath: "/en/contact",
      },
      { notifyEmail },
    );

    expect(res.status).toBe(200);
    expect(notifyEmail).toHaveBeenCalledTimes(1);

    const email = buildLeadEmailPayload(res.validated!);
    expect(email.from).toEqual({ name: "AIdesign Briefs", email: "hello@aidesign.uz" });
    expect(email.to).toBe("baxtiyorjonsobirjonov@gmail.com");
    expect(email.replyTo).toBe("dilshod@company.uz");
    expect(email.subject).not.toMatch(/[\r\n]/);
    expect(email.text).toContain("Andijan Logistics");
    expect(email.text).toContain("Odoo ERP Implementation");
    expect(email.html).not.toContain("<script>alert(1)</script>");
    expect(email.html).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");

    // Non-email contact (Telegram handle) must omit replyTo
    const tgEmail = buildLeadEmailPayload({
      ...res.validated!,
      contact: "@dilshod_uz",
    });
    expect(tgEmail.replyTo).toBeUndefined();
  });
});
