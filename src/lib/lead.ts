import { AGENCY } from "../data/agency";
import { SERVICES_DATA, VALID_SERVICE_SLUGS } from "../data/services";
import {
  extractValidEmailAddress,
  isValidEmailAddress,
  isValidPhoneNumber,
} from "./contact-validation";
import { isLocale, type Locale } from "./i18n";

export { extractValidEmailAddress, isValidEmailAddress, isValidPhoneNumber };

export interface ValidatedLead {
  leadId: string;
  fullName: string;
  company: string;
  email: string;
  phone: string;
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
  notifyEmail?: (lead: ValidatedLead) => Promise<void>;
}

export interface LeadEmailPayload {
  from: { name: string; email: string };
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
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

function normalizeText(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim();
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
        email: "",
        phone: "",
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
  const fullName = normalizeText(data.fullName);
  const company = normalizeText(data.company);
  const email = normalizeText(data.email);
  const phone = normalizeText(data.phone);
  const budgetBand = normalizeText(data.budgetBand);
  const timeline = normalizeText(data.timeline);
  const rawMessage = typeof data.message === "string" ? data.message.trim() : "";
  const locale: Locale = isLocale(typeof data.locale === "string" ? data.locale : undefined)
    ? (data.locale as Locale)
    : "uz";
  const sourcePath = normalizeText(data.sourcePath).slice(0, 160) || "/contact";

  if (fullName.length < 2 || fullName.length > 120) {
    fieldErrors.fullName = "Name must be between 2 and 120 characters.";
  }

  if (company.length > 140) {
    fieldErrors.company = "Company name must be 140 characters or fewer.";
  }

  if (!isValidEmailAddress(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (!isValidPhoneNumber(phone)) {
    fieldErrors.phone = "Please enter a valid phone number (7–15 digits).";
  }

  if (budgetBand.length > 80) {
    fieldErrors.budgetBand = "Budget band is too long.";
  }

  if (timeline.length > 80) {
    fieldErrors.timeline = "Timeline is too long.";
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
      email,
      phone,
      contact: `${phone} · ${email}`,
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
    lead.email ? `Email: ${lead.email}` : null,
    lead.phone ? `Phone: ${lead.phone}` : null,
    `Services: ${serviceNames}`,
    lead.budgetBand ? `Budget: ${lead.budgetBand}` : null,
    lead.timeline ? `Timeline: ${lead.timeline}` : null,
    `Brief: ${lead.message}`,
  ].filter(Boolean);

  return `${AGENCY.telegramUrl}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function buildLeadEmailPayload(lead: ValidatedLead): LeadEmailPayload {
  const serviceNames = formatServiceLabels(lead.services, lead.locale).join(", ");
  const replyTo = extractValidEmailAddress(lead.email || lead.contact);
  const subject = stripHeaderBreaks(
    `[AIdesign · ${lead.locale.toUpperCase()}] New Project Brief — ${lead.fullName}`,
  ).slice(0, 180);

  const textLines = [
    `New AIdesign Project Brief (${lead.locale.toUpperCase()})`,
    `========================================`,
    `Lead ID: ${lead.leadId}`,
    `Submitted: ${lead.createdAt}`,
    `Name: ${lead.fullName}`,
    lead.company ? `Company: ${lead.company}` : null,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone}`,
    `Services: ${serviceNames}`,
    lead.budgetBand ? `Budget: ${lead.budgetBand}` : null,
    lead.timeline ? `Timeline: ${lead.timeline}` : null,
    `Source URL: ${AGENCY.canonicalOrigin}${lead.sourcePath}`,
    ``,
    `Project Brief:`,
    lead.message,
  ].filter((line): line is string => line !== null);

  const telHref = lead.phone.replace(/[^\d+]/g, "");
  const rows: Array<{ label: string; html: string }> = [
    { label: "Lead ID", html: escapeHtml(lead.leadId) },
    { label: "Name", html: escapeHtml(lead.fullName) },
    ...(lead.company ? [{ label: "Company", html: escapeHtml(lead.company) }] : []),
    {
      label: "Email",
      html: `<a href="mailto:${escapeHtml(lead.email)}" style="color:#C93112;text-decoration:none;">${escapeHtml(lead.email)}</a>`,
    },
    {
      label: "Phone",
      html: `<a href="tel:${escapeHtml(telHref)}" style="color:#111317;text-decoration:none;font-weight:600;">${escapeHtml(lead.phone)}</a>`,
    },
    { label: "Services", html: escapeHtml(serviceNames) },
    ...(lead.budgetBand ? [{ label: "Budget", html: escapeHtml(lead.budgetBand) }] : []),
    ...(lead.timeline ? [{ label: "Timeline", html: escapeHtml(lead.timeline) }] : []),
    { label: "Locale", html: escapeHtml(lead.locale.toUpperCase()) },
    { label: "Source", html: escapeHtml(`${AGENCY.canonicalOrigin}${lead.sourcePath}`) },
    { label: "Submitted", html: escapeHtml(lead.createdAt) },
  ];

  const rowsHtml = rows
    .map(
      ({ label, html: cellHtml }) =>
        `<tr><td style="padding:10px 14px;border-bottom:1px solid #E5E2DA;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;color:#555A64;width:130px;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:10px 14px;border-bottom:1px solid #E5E2DA;font-size:14px;color:#111317;vertical-align:top;">${cellHtml}</td></tr>`,
    )
    .join("");

  const html = `<!doctype html>
<html lang="${escapeHtml(lead.locale)}">
  <body style="margin:0;padding:24px;background-color:#F4F3EE;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#111317;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;background:#FFFFFF;border:1px solid #D6D3C9;border-radius:6px;overflow:hidden;">
      <tr>
        <td style="background:#0B0C0F;padding:20px 24px;color:#F4F3EE;">
          <div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#E63E1C;margin-bottom:6px;">AIDESIGN · NEW PROJECT BRIEF (${escapeHtml(lead.locale.toUpperCase())})</div>
          <div style="font-size:20px;font-weight:700;color:#FFFFFF;">${escapeHtml(lead.fullName)}${lead.company ? ` · ${escapeHtml(lead.company)}` : ""}</div>
        </td>
      </tr>
      <tr>
        <td style="padding:20px 24px 8px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border-top:1px solid #E5E2DA;">
            ${rowsHtml}
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 24px 24px;">
          <div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#555A64;margin-bottom:8px;">Project Brief</div>
          <div style="padding:14px 16px;background:#F8F7F4;border:1px solid #E5E2DA;border-radius:4px;font-size:14px;line-height:1.6;color:#111317;white-space:pre-wrap;">${escapeHtml(lead.message)}</div>
        </td>
      </tr>
      <tr>
        <td style="padding:14px 24px;background:#F8F7F4;border-top:1px solid #E5E2DA;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;color:#555A64;">
          Sent via Cloudflare Email Service from hello@aidesign.uz · Manage leads in <a href="${AGENCY.canonicalOrigin}/_emdash/admin" style="color:#C93112;text-decoration:none;">EmDash Admin</a>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return {
    from: { name: "AIdesign Briefs", email: AGENCY.email },
    to: AGENCY.leadDestinationEmail,
    ...(replyTo ? { replyTo } : {}),
    subject,
    text: textLines.join("\n"),
    html,
  };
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
  const tasks: Array<{ name: string; run: () => Promise<void> }> = [];
  if (deps.saveToD1) tasks.push({ name: "D1 persistence", run: () => deps.saveToD1!(lead) });
  if (deps.notifyTelegram) tasks.push({ name: "Telegram notify", run: () => deps.notifyTelegram!(lead) });
  if (deps.notifyEmail) tasks.push({ name: "Email notify", run: () => deps.notifyEmail!(lead) });

  const results = await Promise.allSettled(tasks.map((t) => t.run()));
  let succeeded = 0;
  results.forEach((outcome, index) => {
    if (outcome.status === "fulfilled") {
      succeeded += 1;
    } else {
      const err = outcome.reason;
      console.error(
        `[aidesign:lead] ${tasks[index].name} fallback:`,
        err instanceof Error ? err.message : err,
      );
    }
  });

  if (tasks.length > 0 && succeeded === 0) {
    return {
      status: 503,
      body: {
        ok: false,
        error: "Unable to record your inquiry right now. Please contact us directly via Telegram.",
        telegramUrl: buildTelegramHandoffUrl(lead),
      },
    };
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
