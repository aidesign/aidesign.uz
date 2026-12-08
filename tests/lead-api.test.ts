import { describe, expect, it, vi } from "vitest";
import { EMAIL_HTML_PATTERN, PHONE_HTML_PATTERN } from "../src/lib/contact-validation";
import {
  buildLeadEmailPayload,
  buildTelegramHandoffUrl,
  isValidEmailAddress,
  isValidPhoneNumber,
  processLeadSubmission,
  validateLeadPayload,
} from "../src/lib/lead";

describe("Lead brief validation & /api/lead processing", () => {
  it("accepts a valid agency brief with dedicated email + phone and returns leadId + prefilled Telegram URL", async () => {
    const saveToD1 = vi.fn(async () => {});
    const notifyTelegram = vi.fn(async () => {});
    const notifyEmail = vi.fn(async () => {});

    const res = await processLeadSubmission(
      {
        fullName: "Azizbek Karimov",
        company: "Fergana Textile Group",
        email: "azizbek@ferganatextile.uz",
        phone: "+998 90 123 45 67",
        services: ["odoo-erp", "seo-geo-aeo"],
        budgetBand: "$5k-$15k",
        timeline: "1-2 months",
        message: "Need Odoo ERP for warehouse + SEO/GEO for export catalog.",
        locale: "uz",
        sourcePath: "/contact",
        website: "",
      },
      { saveToD1, notifyTelegram, notifyEmail },
    );

    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(res.body.leadId).toMatch(/^lead_/);
    expect(res.body.telegramUrl).toContain("https://t.me/aidesignpro");
    expect(res.validated?.email).toBe("azizbek@ferganatextile.uz");
    expect(res.validated?.phone).toBe("+998 90 123 45 67");
    expect(res.validated?.contact).toBe("+998 90 123 45 67 · azizbek@ferganatextile.uz");
    expect(saveToD1).toHaveBeenCalledTimes(1);
    expect(notifyTelegram).toHaveBeenCalledTimes(1);
    expect(notifyEmail).toHaveBeenCalledTimes(1);
  });

  it("rejects gibberish phone input (e.g. d231d23d2d), invalid emails, and unknown service slugs with structured 400 fieldErrors", () => {
    // HTML pattern attributes compile with the RegExp /v (unicodeSets) flag in modern browsers
    const emailRe = new RegExp(`^(?:${EMAIL_HTML_PATTERN})$`, "v");
    const phoneRe = new RegExp(`^(?:${PHONE_HTML_PATTERN})$`, "v");
    expect(emailRe.test("baxtiyorjonsobirjonov@gmail.com")).toBe(true);
    expect(emailRe.test("d231d23d2d")).toBe(false);
    expect(phoneRe.test("+998 90 123 45 67")).toBe(true);
    expect(phoneRe.test("d231d23d2d")).toBe(false);

    expect(isValidPhoneNumber("d231d23d2d")).toBe(false);
    expect(isValidPhoneNumber("12345")).toBe(false);
    expect(isValidPhoneNumber("+998 90 123 45 67")).toBe(true);
    expect(isValidPhoneNumber("(90) 123-45-67")).toBe(true);

    expect(isValidEmailAddress("d231d23d2d")).toBe(false);
    expect(isValidEmailAddress("user@localhost")).toBe(false);
    expect(isValidEmailAddress("baxtiyorjonsobirjonov@gmail.com")).toBe(true);

    const result = validateLeadPayload({
      fullName: "",
      email: "not-an-email",
      phone: "d231d23d2d",
      services: ["nonexistent-service"],
      message: "a".repeat(2500),
    });

    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.fieldErrors.fullName).toBeDefined();
      expect(result.fieldErrors.email).toBeDefined();
      expect(result.fieldErrors.phone).toBeDefined();
      expect(result.fieldErrors.services).toBeDefined();
      expect(result.fieldErrors.message).toBeDefined();
    }
  });

  it("silently absorbs honeypot bot submissions without touching D1, Telegram, or Email", async () => {
    const saveToD1 = vi.fn(async () => {});
    const notifyTelegram = vi.fn(async () => {});
    const notifyEmail = vi.fn(async () => {});

    const res = await processLeadSubmission(
      {
        fullName: "Bot Name",
        email: "bot@spam.invalid",
        phone: "+998901112233",
        services: ["google-ads"],
        message: "Buy cheap links",
        website: "https://spam.example",
      },
      { saveToD1, notifyTelegram, notifyEmail },
    );

    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(saveToD1).not.toHaveBeenCalled();
    expect(notifyTelegram).not.toHaveBeenCalled();
    expect(notifyEmail).not.toHaveBeenCalled();
  });

  it("rejects oversized name/email/phone fields instead of silently truncating", () => {
    const res = validateLeadPayload({
      fullName: "A".repeat(150),
      email: `${"a".repeat(160)}@example.com`,
      phone: "+99890123456789012345",
      services: ["odoo-erp"],
      message: "Valid project summary with enough detail.",
    });
    expect(res.valid).toBe(false);
    if (!res.valid) {
      expect(res.fieldErrors.fullName).toBeDefined();
      expect(res.fieldErrors.email).toBeDefined();
      expect(res.fieldErrors.phone).toBeDefined();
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
        email: "madina@andijan-delivery.uz",
        phone: "+998 88 900 02 03",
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
        email: "madina@andijan-delivery.uz",
        phone: "+998 88 900 02 03",
        services: ["mobile-apps", "meta-ads-smm"],
        message: "Launching a delivery app in Andijan.",
        locale: "ru",
      },
      { saveToD1, notifyTelegram },
    );

    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(notifyTelegram).toHaveBeenCalledTimes(1);
    const tgUrl = buildTelegramHandoffUrl(res.validated!);
    expect(tgUrl).toContain("https://t.me/aidesignpro");
    expect(decodeURIComponent(tgUrl)).toContain("Email: madina@andijan-delivery.uz");
    expect(decodeURIComponent(tgUrl)).toContain("Phone: +998 88 900 02 03");
  });

  it("delivers form briefs to Gmail via Cloudflare Email Service with escaped HTML, mailto/tel links, plain text, and Reply-To", async () => {
    const notifyEmail = vi.fn(async () => {});
    const res = await processLeadSubmission(
      {
        fullName: "Dilshod <CTO>\r\nInject",
        company: "Andijan Logistics",
        email: "dilshod@company.uz",
        phone: "+998 90 555 44 33",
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
    expect(email.text).toContain("Email: dilshod@company.uz");
    expect(email.text).toContain("Phone: +998 90 555 44 33");
    expect(email.html).toContain('href="mailto:dilshod@company.uz"');
    expect(email.html).toContain('href="tel:+998905554433"');
    expect(email.html).not.toContain("<script>alert(1)</script>");
    expect(email.html).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
  });
});
