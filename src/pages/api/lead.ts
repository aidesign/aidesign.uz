import type { APIRoute } from "astro";
import { formatServiceLabels, processLeadSubmission, type ValidatedLead } from "../../lib/lead";

interface WorkerLeadEnv {
  DB?: {
    prepare: (sql: string) => {
      bind: (...args: unknown[]) => {
        run: () => Promise<unknown>;
      };
    };
  };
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
    `INSERT INTO ec_leads (id, status, locale, title, full_name, company, contact_channel, services, budget_band, timeline, message, source_path, created_at, updated_at)
     VALUES (?, 'published', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  )
    .bind(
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
    `Contact: ${lead.contact}`,
    `Services: ${services}`,
    lead.budgetBand ? `Budget: ${lead.budgetBand}` : null,
    lead.timeline ? `Timeline: ${lead.timeline}` : null,
    `Source: ${lead.sourcePath}`,
    `Brief: ${lead.message}`,
  ]
    .filter(Boolean)
    .join("\n");

  await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: env.TELEGRAM_CHAT_ID,
      text,
      disable_web_page_preview: true,
    }),
  });
}

export const POST: APIRoute = async ({ request }) => {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: "Invalid JSON request body." }),
      {
        status: 400,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store",
        },
      },
    );
  }

  const env = await resolveWorkerEnv();
  const result = await processLeadSubmission(rawBody, {
    saveToD1: (lead) => saveLeadToD1(env, lead),
    notifyTelegram: (lead) => sendTelegramNotification(env, lead),
  });

  return new Response(JSON.stringify(result.body), {
    status: result.status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
};
