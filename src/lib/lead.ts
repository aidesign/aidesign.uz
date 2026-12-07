import { AGENCY } from "../data/agency";
import { SERVICES_DATA, VALID_SERVICE_SLUGS } from "../data/services";
import { isLocale, type Locale } from "./i18n";

export interface ValidatedLead {
  leadId: string;
  fullName: string;
  company: string;
  contact: string;
  services: string[];
  budgetBand: string;
  timeline: string;
  message: string;
  locale: Locale;
  sourcePath: string;
  createdAt: string;
}

export type LeadValidationResult =
  | { valid: true; honeypot: boolean; lead: ValidatedLead }
  | { valid: false; fieldErrors: Record<string, string> };

export interface LeadPersistenceDeps {
  saveToD1?: (lead: ValidatedLead) => Promise<void>;
  notifyTelegram?: (lead: ValidatedLead) => Promise<void>;
}

export interface LeadProcessResult {
  status: number;
  body: {
    ok: boolean;
    leadId?: string;
    telegramUrl?: string;
    fieldErrors?: Record<string, string>;
    error?: string;
  };
  validated?: ValidatedLead;
}

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLen);
}

function generateLeadId(): string {
  const rand =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `lead_${Date.now().toString(36)}_${rand}`;
}

export function validateLeadPayload(raw: unknown): LeadValidationResult {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {
      valid: false,
      fieldErrors: { form: "Invalid payload format." },
    };
  }

  const data = raw as Record<string, unknown>;
  const honeypotValue = typeof data.website === "string" ? data.website.trim() : "";
  if (honeypotValue.length > 0) {
    return {
      valid: true,
      honeypot: true,
      lead: {
        leadId: generateLeadId(),
        fullName: "",
        company: "",
        contact: "",
        services: [],
        budgetBand: "",
        timeline: "",
        message: "",
        locale: "uz",
        sourcePath: "/contact",
        createdAt: new Date().toISOString(),
      },
    };
  }

  const fieldErrors: Record<string, string> = {};
  const fullName = cleanString(data.fullName, 120);
  const company = cleanString(data.company, 140);
  const contact = cleanString(data.contact, 160);
  const budgetBand = cleanString(data.budgetBand, 80);
  const timeline = cleanString(data.timeline, 80);
  const rawMessage = typeof data.message === "string" ? data.message.trim() : "";
  const locale: Locale = isLocale(typeof data.locale === "string" ? data.locale : undefined)
    ? (data.locale as Locale)
    : "uz";
  const sourcePath = cleanString(data.sourcePath, 160) || "/contact";

  if (fullName.length < 2) {
    fieldErrors.fullName = "Name must be at least 2 characters.";
  }

  if (contact.length < 3) {
    fieldErrors.contact = "Please enter a valid Telegram, phone, or email.";
  }

  const rawServices = Array.isArray(data.services)
    ? data.services.filter((item): item is string => typeof item === "string")
    : [];
  const uniqueServices = [...new Set(rawServices.map((s) => s.trim()).filter(Boolean))];
  const invalidSlugs = uniqueServices.filter((s) => !VALID_SERVICE_SLUGS.has(s));

  if (uniqueServices.length === 0 || invalidSlugs.length > 0) {
    fieldErrors.services = "Please select one or more valid services.";
  }

  if (rawMessage.length < 10 || rawMessage.length > 2000) {
    fieldErrors.message = "Message must be between 10 and 2000 characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { valid: false, fieldErrors };
  }

  return {
    valid: true,
    honeypot: false,
    lead: {
      leadId: generateLeadId(),
      fullName,
      company,
      contact,
      services: uniqueServices,
      budgetBand,
      timeline,
      message: rawMessage,
      locale,
      sourcePath,
      createdAt: new Date().toISOString(),
    },
  };
}

export function formatServiceLabels(slugs: string[], locale: Locale): string[] {
  return slugs.map((slug) => {
    const found = SERVICES_DATA.find((s) => s.slug === slug);
    return found ? found.locales[locale].title : slug;
  });
}

export function buildTelegramHandoffUrl(lead: ValidatedLead): string {
  const serviceNames = formatServiceLabels(lead.services, lead.locale).join(", ");
  const lines = [
    `Assalomu alaykum / Hello AIdesign!`,
    `Name: ${lead.fullName}`,
    lead.company ? `Company: ${lead.company}` : null,
    `Contact: ${lead.contact}`,
    `Services: ${serviceNames}`,
    lead.budgetBand ? `Budget: ${lead.budgetBand}` : null,
    lead.timeline ? `Timeline: ${lead.timeline}` : null,
    `Brief: ${lead.message}`,
  ].filter(Boolean);

  return `${AGENCY.telegramUrl}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export async function processLeadSubmission(
  raw: unknown,
  deps: LeadPersistenceDeps = {},
): Promise<LeadProcessResult> {
  const checked = validateLeadPayload(raw);
  if (!checked.valid) {
    return {
      status: 400,
      body: {
        ok: false,
        fieldErrors: checked.fieldErrors,
      },
    };
  }

  if (checked.honeypot) {
    return {
      status: 200,
      body: {
        ok: true,
        leadId: checked.lead.leadId,
        telegramUrl: AGENCY.telegramUrl,
      },
    };
  }

  const { lead } = checked;

  if (deps.saveToD1) {
    try {
      await deps.saveToD1(lead);
    } catch (err) {
      console.error("[aidesign:lead] D1 persistence fallback:", err instanceof Error ? err.message : err);
    }
  }

  if (deps.notifyTelegram) {
    try {
      await deps.notifyTelegram(lead);
    } catch (err) {
      console.error("[aidesign:lead] Telegram notify fallback:", err instanceof Error ? err.message : err);
    }
  }

  return {
    status: 200,
    body: {
      ok: true,
      leadId: lead.leadId,
      telegramUrl: buildTelegramHandoffUrl(lead),
    },
    validated: lead,
  };
}
