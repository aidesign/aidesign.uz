import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import sharp from "sharp";
import { AGENCY } from "../src/data/agency";
import { INSIGHTS_DATA } from "../src/data/insights";
import { PROJECTS_DATA } from "../src/data/projects";
import { SERVICES_DATA } from "../src/data/services";
import { UI_COPY } from "../src/data/ui-copy";
import { LOCALES, type Locale } from "../src/lib/i18n";

interface OgCardSpec {
  locale: Locale;
  key: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  tags: string[];
}

const FONT_DIR = resolve("scripts/og-fonts");
const OUT_DIR = resolve("public/og");

const onestRegular = readFileSync(resolve(FONT_DIR, "Onest-Regular.ttf"));
const onestBold = readFileSync(resolve(FONT_DIR, "Onest-Bold.ttf"));
const jetbrainsMono = readFileSync(resolve(FONT_DIR, "JetBrainsMono-Medium.ttf"));

function sanitizeMono(text: string): string {
  // JetBrainsMono-Medium has U+02BC and U+2018, not U+02BB (Uzbek turned comma)
  return text.replace(/\u02bb/g, "\u2018");
}

function clampText(text: string, maxChars: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxChars) return clean;
  const cut = clean.slice(0, maxChars - 1);
  const lastSpace = cut.lastIndexOf(" ");
  const trimmed = (lastSpace > maxChars * 0.6 ? cut.slice(0, lastSpace) : cut)
    .trim()
    .replace(/[,;:\-–—]+$/, "");
  return `${trimmed}…`;
}

const LOCALE_BADGE: Record<Locale, string> = {
  uz: "UZ · ANDIJON, O‘ZBEKISTON",
  ru: "RU · АНДИЖАН, УЗБЕКИСТАН",
  en: "EN · ANDIJAN, UZBEKISTAN",
};

const HOME_TAGS: Record<Locale, string[]> = {
  uz: ["Veb & Mobil", "Odoo & CRM/ERP", "SEO · GEO · Ads"],
  ru: ["Веб и Мобильные", "Odoo и CRM/ERP", "SEO · GEO · Ads"],
  en: ["Web & Mobile", "Odoo & CRM/ERP", "SEO · GEO · Ads"],
};

function collectCardSpecs(): OgCardSpec[] {
  const specs: OgCardSpec[] = [];

  for (const locale of LOCALES) {
    const copy = UI_COPY[locale];

    // 1. 8 core static pages
    specs.push(
      {
        locale,
        key: "home",
        eyebrow: copy.hero.eyebrow,
        headline: copy.hero.h1,
        subtitle: copy.hero.lead,
        tags: HOME_TAGS[locale],
      },
      {
        locale,
        key: "services",
        eyebrow: copy.home.servicesEyebrow,
        headline: copy.home.servicesHeading,
        subtitle: copy.home.servicesLead,
        tags: HOME_TAGS[locale],
      },
      {
        locale,
        key: "work",
        eyebrow: copy.workPage.eyebrow,
        headline: copy.workPage.h1,
        subtitle: copy.workPage.lead,
        tags: ["Tores.ai", "Rekap.ai", "Veya Yachts"],
      },
      {
        locale,
        key: "about",
        eyebrow: copy.aboutPage.eyebrow,
        headline: copy.aboutPage.h1,
        subtitle: copy.aboutPage.lead,
        tags: ["Andijan HQ", "UZ · RU · EN", "12 Services"],
      },
      {
        locale,
        key: "process",
        eyebrow: copy.home.processEyebrow,
        headline: copy.home.processHeading,
        subtitle: copy.home.processLead,
        tags: ["01 Audit", "02 Architecture", "03 Launch"],
      },
      {
        locale,
        key: "insights",
        eyebrow: copy.insightsPage.eyebrow,
        headline: copy.insightsPage.h1,
        subtitle: copy.insightsPage.lead,
        tags: ["SEO / GEO / AEO", "Odoo ERP", "ChatGPT Ads"],
      },
      {
        locale,
        key: "contact",
        eyebrow: copy.contactPage.eyebrow,
        headline: copy.contactPage.h1,
        subtitle: copy.contactPage.lead,
        tags: [AGENCY.email, AGENCY.telegramHandle, AGENCY.phone],
      },
      {
        locale,
        key: "privacy",
        eyebrow: copy.privacyPage.eyebrow,
        headline: copy.privacyPage.h1,
        subtitle: copy.privacyPage.intro,
        tags: ["O‘RQ-547 / ZRU-547", AGENCY.brandName, AGENCY.email],
      },
    );

    // 2. 12 services
    for (const service of SERVICES_DATA) {
      const loc = service.locales[locale];
      specs.push({
        locale,
        key: `service-${service.slug}`,
        eyebrow: `SERVICE ${service.code} · ${AGENCY.brandName.toUpperCase()}`,
        headline: loc.title,
        subtitle: loc.tagline,
        tags: service.techStack.slice(0, 3),
      });
    }

    // 3. 5 verified projects
    for (const project of PROJECTS_DATA) {
      const loc = project.locales[locale];
      specs.push({
        locale,
        key: `work-${project.slug}`,
        eyebrow: `CASE STUDY · ${project.accentLabel}`,
        headline: loc.title,
        subtitle: loc.summary,
        tags: project.scopeTags.slice(0, 3),
      });
    }

    // 4. 3 insights playbooks
    for (const insight of INSIGHTS_DATA) {
      const loc = insight.locales[locale];
      specs.push({
        locale,
        key: `insight-${insight.slug}`,
        eyebrow: `PLAYBOOK · ${AGENCY.brandName.toUpperCase()} · ${loc.readingTime.toUpperCase()}`,
        headline: loc.title,
        subtitle: loc.excerpt,
        tags: ["AIdesign Research", insight.updatedAt, locale.toUpperCase()],
      });
    }
  }

  return specs;
}

function buildSatoriTree(spec: OgCardSpec) {
  const headline = clampText(spec.headline, 86);
  const subtitle = clampText(spec.subtitle, 150);
  const eyebrow = sanitizeMono(clampText(spec.eyebrow, 64));
  const badge = sanitizeMono(LOCALE_BADGE[spec.locale]);
  const headlineFontSize = headline.length > 56 ? 44 : headline.length > 38 ? 50 : 56;

  return {
    type: "div",
    props: {
      style: {
        width: "1200px",
        height: "630px",
        display: "flex",
        backgroundColor: "#0B0C0F",
        color: "#F4F3EE",
        position: "relative",
        overflow: "hidden",
        fontFamily: "Onest",
      },
      children: [
        // Architectural grid + vermilion topographic contour lines background
        {
          type: "svg",
          props: {
            width: 1200,
            height: 630,
            viewBox: "0 0 1200 630",
            style: {
              position: "absolute",
              top: 0,
              left: 0,
              width: "1200px",
              height: "630px",
            },
            children: [
              // Subtle Swiss blueprint grid
              {
                type: "path",
                props: {
                  d: "M0 126H1200M0 252H1200M0 378H1200M0 504H1200M240 0V630M480 0V630M720 0V630M960 0V630",
                  stroke: "#181C26",
                  strokeWidth: 1,
                },
              },
              // Concentric topographic contour rings on right edge (echoing live Three.js hero)
              {
                type: "ellipse",
                props: {
                  cx: 1030,
                  cy: 300,
                  rx: 340,
                  ry: 240,
                  stroke: "#232836",
                  strokeWidth: 1.5,
                  fill: "none",
                },
              },
              {
                type: "ellipse",
                props: {
                  cx: 1030,
                  cy: 300,
                  rx: 255,
                  ry: 175,
                  stroke: "#42211B",
                  strokeWidth: 1.5,
                  fill: "none",
                },
              },
              {
                type: "ellipse",
                props: {
                  cx: 1030,
                  cy: 300,
                  rx: 170,
                  ry: 112,
                  stroke: "#E63E1C",
                  strokeOpacity: 0.55,
                  strokeWidth: 2,
                  fill: "none",
                },
              },
              {
                type: "ellipse",
                props: {
                  cx: 1030,
                  cy: 300,
                  rx: 88,
                  ry: 54,
                  stroke: "#E63E1C",
                  strokeOpacity: 0.85,
                  strokeWidth: 2.5,
                  fill: "none",
                },
              },
              // Top vermilion accent rule
              {
                type: "rect",
                props: {
                  x: 0,
                  y: 0,
                  width: 1200,
                  height: 5,
                  fill: "#E63E1C",
                },
              },
            ],
          },
        },

        // Safe inner 1072x536 content frame (explicit bounds prevent Satori overflow)
        {
          type: "div",
          props: {
            style: {
              position: "absolute",
              top: "48px",
              left: "64px",
              width: "1072px",
              height: "536px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            },
            children: [
              // Top Bar: Brand Mark + Location Stamp
              {
                type: "div",
                props: {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "1072px",
                  },
                  children: [
                    {
                      type: "div",
                      props: {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: "16px",
                        },
                        children: [
                          {
                            type: "svg",
                            props: {
                              width: 44,
                              height: 44,
                              viewBox: "0 0 28 28",
                              children: [
                                {
                                  type: "rect",
                                  props: {
                                    x: 1,
                                    y: 1,
                                    width: 26,
                                    height: 26,
                                    rx: 4,
                                    fill: "#14161C",
                                    stroke: "#343A4A",
                                    strokeWidth: 1.5,
                                  },
                                },
                                {
                                  type: "path",
                                  props: {
                                    d: "M7 20L13.5 7.5H15.8L21 20H18.1L16.9 16.9H11.1L9.9 20H7Z",
                                    fill: "#F4F3EE",
                                  },
                                },
                                {
                                  type: "rect",
                                  props: {
                                    x: 19,
                                    y: 6,
                                    width: 3.5,
                                    height: 3.5,
                                    fill: "#E63E1C",
                                  },
                                },
                              ],
                            },
                          },
                          {
                            type: "div",
                            props: {
                              style: {
                                display: "flex",
                                alignItems: "baseline",
                                fontSize: "28px",
                                fontWeight: 700,
                                letterSpacing: "-0.02em",
                                color: "#FFFFFF",
                              },
                              children: "AIdesign",
                            },
                          },
                        ],
                      },
                    },
                    {
                      type: "div",
                      props: {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          padding: "8px 16px",
                          borderRadius: "4px",
                          border: "1px solid #2A2F3D",
                          backgroundColor: "#14161C",
                          fontFamily: "JetBrains Mono",
                          fontSize: "14px",
                          color: "#D0D4DD",
                          letterSpacing: "0.06em",
                        },
                        children: [
                          {
                            type: "div",
                            props: {
                              style: {
                                width: "8px",
                                height: "8px",
                                borderRadius: "9999px",
                                backgroundColor: "#E63E1C",
                              },
                            },
                          },
                          {
                            type: "div",
                            props: {
                              style: { display: "flex" },
                              children: badge,
                            },
                          },
                        ],
                      },
                    },
                  ],
                },
              },

              // Center Content Block
              {
                type: "div",
                props: {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    width: "920px",
                    gap: "16px",
                  },
                  children: [
                    {
                      type: "div",
                      props: {
                        style: {
                          display: "flex",
                          fontFamily: "JetBrains Mono",
                          fontSize: "15px",
                          color: "#E63E1C",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                        },
                        children: eyebrow,
                      },
                    },
                    {
                      type: "div",
                      props: {
                        style: {
                          display: "flex",
                          fontSize: `${headlineFontSize}px`,
                          fontWeight: 700,
                          lineHeight: 1.12,
                          letterSpacing: "-0.025em",
                          color: "#FFFFFF",
                        },
                        children: headline,
                      },
                    },
                    {
                      type: "div",
                      props: {
                        style: {
                          display: "flex",
                          fontSize: "21px",
                          fontWeight: 400,
                          lineHeight: 1.44,
                          color: "#C2C7D1",
                          width: "860px",
                        },
                        children: subtitle,
                      },
                    },
                  ],
                },
              },

              // Footer Bar
              {
                type: "div",
                props: {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "1072px",
                    paddingTop: "20px",
                    borderTop: "1px solid #232732",
                  },
                  children: [
                    {
                      type: "div",
                      props: {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          fontFamily: "JetBrains Mono",
                          fontSize: "15px",
                          color: "#9BA0AA",
                        },
                        children: [
                          {
                            type: "div",
                            props: {
                              style: {
                                display: "flex",
                                color: "#FFFFFF",
                              },
                              children: "aidesign.uz",
                            },
                          },
                          {
                            type: "div",
                            props: {
                              style: { display: "flex" },
                              children: `· ${AGENCY.email} · ${AGENCY.telegramHandle}`,
                            },
                          },
                        ],
                      },
                    },
                    {
                      type: "div",
                      props: {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        },
                        children: spec.tags.slice(0, 3).map((tag) => ({
                          type: "div",
                          props: {
                            style: {
                              display: "flex",
                              padding: "6px 12px",
                              borderRadius: "4px",
                              border: "1px solid #2A2F3D",
                              backgroundColor: "#14161C",
                              fontFamily: "JetBrains Mono",
                              fontSize: "13px",
                              color: "#D0D4DD",
                            },
                            children: sanitizeMono(clampText(tag, 18)),
                          },
                        })),
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
      ],
    },
  };
}

async function renderCardPng(spec: OgCardSpec): Promise<Buffer> {
  const svg = await satori(buildSatoriTree(spec) as never, {
    width: 1200,
    height: 630,
    fonts: [
      { name: "Onest", data: onestRegular, weight: 400, style: "normal" },
      { name: "Onest", data: onestBold, weight: 700, style: "normal" },
      { name: "JetBrains Mono", data: jetbrainsMono, weight: 500, style: "normal" },
    ],
  });

  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: 1200 },
  });
  const rawPng = resvg.render().asPng();

  // Palette-optimize PNG for crisp 1200x630 previews well under WhatsApp/Telegram limits (~35 KB)
  return sharp(rawPng)
    .png({ compressionLevel: 9, palette: true, quality: 92, effort: 8 })
    .toBuffer();
}

async function main() {
  const started = Date.now();
  const specs = collectCardSpecs();

  for (const locale of LOCALES) {
    mkdirSync(resolve(OUT_DIR, locale), { recursive: true });
  }

  let totalBytes = 0;
  let maxBytes = 0;

  // Render in bounded concurrency batches so build finishes in ~3s without spiking RAM
  const BATCH = 8;
  for (let i = 0; i < specs.length; i += BATCH) {
    const slice = specs.slice(i, i + BATCH);
    await Promise.all(
      slice.map(async (spec) => {
        const png = await renderCardPng(spec);
        totalBytes += png.byteLength;
        if (png.byteLength > maxBytes) maxBytes = png.byteLength;
        writeFileSync(resolve(OUT_DIR, spec.locale, `${spec.key}.png`), png);
      }),
    );
  }

  const elapsed = ((Date.now() - started) / 1000).toFixed(2);
  console.log(
    `Generated ${specs.length} PNG OG cards (1200x630) in ${elapsed}s — avg ${Math.round(
      totalBytes / specs.length / 1024,
    )} KB, max ${Math.round(maxBytes / 1024)} KB`,
  );
}

main().catch((err) => {
  console.error("OG PNG generation failed:", err);
  process.exit(1);
});
