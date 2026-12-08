import type { APIRoute } from "astro";
import {
  buildLeadEmailPayload,
  formatServiceLabels,
  processLeadSubmission,
  type ValidatedLead,
} from "../../lib/lead";

const MAX_BODY_BYTES = 16 * 1024;

interface WorkerLeadEnv {
  DB?: {
    prepare: (sql: string) => {
      bind: (...args: unknown[]) => {
        run: () => Promise<unknown>;
      };
    };
  };
  LEAD_EMAIL?: SendEmail;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
}

async function resolveWorkerEnv(): Promise<WorkerLeadEnv> {
  try {
    const mod = (await import("cloudflare:workers")) as { env?: WorkerLeadEnv };
    return mod.env ?? {};
  } catch {
    return {};
  }
}

async function saveLeadToD1(env: WorkerLeadEnv, lead: ValidatedLead): Promise<void> {
  if (!env.DB) return;
  const serviceSummary = formatServiceLabels(lead.services, lead.locale).join(", ");
  const title = `${lead.fullName} — ${serviceSummary}`.slice(0, 180);

  await env.DB.prepare(
    `INSERT INTO ec_leads (id, translation_group, status, locale, title, full_name, company, contact_channel, services, budget_band, timeline, message, source_path, created_at, updated_at)
     VALUES (?, ?, 'published', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  )
    .bind(
      lead.leadId,
      lead.leadId,
      lead.locale,
      title,
      lead.fullName,
      lead.company,
      lead.contact,
      lead.services.join(", "),
      lead.budgetBand,
      lead.timeline,
      lead.message,
      lead.sourcePath,
      lead.createdAt,
      lead.createdAt,
    )
    .run();
}

async function sendTelegramNotification(env: WorkerLeadEnv, lead: ValidatedLead): Promise<void> {
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) return;
  const services = formatServiceLabels(lead.services, lead.locale).join(", ");
  const text = [
    `New AIdesign Project Brief (${lead.locale.toUpperCase()})`,
    `ID: ${lead.leadId}`,
    `Name: ${lead.fullName}`,
    lead.company ? `Company: ${lead.company}` : null,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone}`,
    `Services: ${services}`,
    lead.budgetBand ? `Budget: ${lead.budgetBand}` : null,
    lead.timeline ? `Timeline: ${lead.timeline}` : null,
    `Source: ${lead.sourcePath}`,
    `Brief: ${lead.message}`,
  ]
    .filter(Boolean)
    .join("\n");

  const res = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal: AbortSignal.timeout(8000),
    body: JSON.stringify({
      chat_id: env.TELEGRAM_CHAT_ID,
      text,
      disable_web_page_preview: true,
    }),
  });

  if (!res.ok) {
    throw new Error(`Telegram API returned HTTP ${res.status}`);
  }
}

async function sendLeadEmail(env: WorkerLeadEnv, lead: ValidatedLead): Promise<void> {
  if (!env.LEAD_EMAIL) return;
  const payload = buildLeadEmailPayload(lead);
  await env.LEAD_EMAIL.send(payload);
}

function jsonResponse(payload: unknown, status: number): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export const POST: APIRoute = async ({ request, url }) => {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonResponse({ ok: false, error: "Content-Type must be application/json." }, 415);
  }

  const originHeader = request.headers.get("origin");
  if (originHeader && originHeader !== url.origin) {
    return jsonResponse({ ok: false, error: "Cross-origin submissions are not permitted." }, 403);
  }

  const contentLength = Number(request.headers.get("content-length") || "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: "Request body too large." }, 413);
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return jsonResponse({ ok: false, error: "Unable to read request body." }, 400);
  }

  if (new TextEncoder().encode(rawText).byteLength > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: "Request body too large." }, 413);
  }

  let rawBody: unknown;
  try {
    rawBody = JSON.parse(rawText);
  } catch {
    return jsonResponse({ ok: false, error: "Invalid JSON request body." }, 400);
  }

  const env = await resolveWorkerEnv();
  const hasTelegram = Boolean(env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID);

  const result = await processLeadSubmission(rawBody, {
    saveToD1: env.DB ? (lead) => saveLeadToD1(env, lead) : undefined,
    notifyTelegram: hasTelegram ? (lead) => sendTelegramNotification(env, lead) : undefined,
    notifyEmail: env.LEAD_EMAIL ? (lead) => sendLeadEmail(env, lead) : undefined,
  });

  return jsonResponse(result.body, result.status);
};
