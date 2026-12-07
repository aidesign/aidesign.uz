import { describe, expect, it, vi } from "vitest";
import {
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

  it("still succeeds and returns Telegram handoff if D1 persistence is unavailable on a fresh Worker", async () => {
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
});
