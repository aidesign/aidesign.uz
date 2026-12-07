import type { APIRoute } from "astro";
import { AGENCY } from "../../data/agency";
import { SERVICES_DATA } from "../../data/services";
import { PROJECTS_DATA } from "../../data/projects";
import { INSIGHTS_DATA } from "../../data/insights";
import { isLocale, type Locale } from "../../lib/i18n";

function escapeSvg(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const GET: APIRoute = ({ params, url }) => {
  const rawSlug = String(params.slug || "home").replace(/\.svg$/, "");
  const langParam = url.searchParams.get("lang");
  const locale: Locale = isLocale(langParam) ? langParam : "uz";

  let headline = "IT, Odoo ERP, AI & SEO/GEO/AEO Agency in Andijan";
  let eyebrow = "AIDESIGN · ANDIJAN, UZBEKISTAN · UZ / RU / EN";

  if (rawSlug.startsWith("service-")) {
    const slug = rawSlug.slice(8);
    const found = SERVICES_DATA.find((s) => s.slug === slug);
    if (found) {
      headline = found.locales[locale].title;
      eyebrow = `SERVICE ${found.code} · ${AGENCY.brandName.toUpperCase()} ANDIJAN`;
    }
  } else if (rawSlug.startsWith("work-")) {
    const slug = rawSlug.slice(5);
    const found = PROJECTS_DATA.find((p) => p.slug === slug);
    if (found) {
      headline = found.client;
      eyebrow = `VERIFIED CASE STUDY · ${found.accentLabel}`;
    }
  } else if (rawSlug.startsWith("insight-")) {
    const slug = rawSlug.slice(8);
    const found = INSIGHTS_DATA.find((i) => i.slug === slug);
    if (found) {
      headline = found.locales[locale].title;
      eyebrow = `PLAYBOOK · ${AGENCY.brandName.toUpperCase()}`;
    }
  }

  const safeHeadline = escapeSvg(headline.slice(0, 72));
  const safeEyebrow = escapeSvg(eyebrow);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" fill="none">
  <rect width="1200" height="630" fill="#0B0C0F"/>
  <path d="M0 126H1200M0 252H1200M0 378H1200M0 504H1200M240 0V630M480 0V630M720 0V630M960 0V630" stroke="#1E222D" stroke-width="1"/>
  <path d="M0 470 C 280 390, 560 540, 860 440 C 1020 390, 1120 420, 1200 380" stroke="#E63E1C" stroke-width="2.5" stroke-opacity="0.7"/>
  <rect x="72" y="72" width="44" height="44" rx="5" stroke="#343A4A" stroke-width="2"/>
  <path d="M83 105L93.5 84.5H97.5L106 105H101L99 100H89.5L87.5 105H83Z" fill="#F4F3EE"/>
  <rect x="103" y="81" width="6" height="6" fill="#E63E1C"/>
  <text x="134" y="102" fill="#F4F3EE" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="700">AIdesign</text>
  <text x="72" y="210" fill="#E63E1C" font-family="ui-monospace, monospace" font-size="18" letter-spacing="2">${safeEyebrow}</text>
  <text x="72" y="290" fill="#FFFFFF" font-family="system-ui, -apple-system, sans-serif" font-size="46" font-weight="700">${safeHeadline}</text>
  <line x1="72" y1="530" x2="1128" y2="530" stroke="#252934"/>
  <text x="72" y="575" fill="#9BA0AA" font-family="ui-monospace, monospace" font-size="18">aidesign.uz · 14 Bepayon St, Andijan · +998 88 900 02 03 · @aidesignpro</text>
</svg>`;

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
};
