import { AGENCY } from "../data/agency";
import {
  LOCALE_LABELS,
  LOCALES,
  getAlternateUrls,
  normalizeOrigin,
  normalizePathname,
  type AlternateLink,
  type Locale,
} from "./i18n";

export interface SeoInput {
  origin: string;
  pathname: string;
  locale: Locale;
  title: string;
  description: string;
  ogSlug?: string;
  ogType?: "website" | "article";
  noindex?: boolean;
}

export interface SeoMetadata {
  fullTitle: string;
  title: string;
  description: string;
  canonical: string;
  ogLocale: string;
  ogAlternateLocales: string[];
  ogType: "website" | "article";
  ogImage: string;
  ogImageWidth: number;
  ogImageHeight: number;
  ogImageType: string;
  ogImageAlt: string;
  alternates: AlternateLink[];
  noindex: boolean;
}

export function resolvePublicOrigin(requestOrigin?: string, settingsUrl?: string | null): string {
  const candidate = settingsUrl || requestOrigin || AGENCY.canonicalOrigin;
  return normalizeOrigin(candidate);
}

export function buildSeoMetadata(input: SeoInput): SeoMetadata {
  const origin = normalizeOrigin(input.origin);
  const path = normalizePathname(input.pathname);
  const canonical = `${origin}${path === "/" ? "/" : path}`;
  const fullTitle = input.title.includes(AGENCY.brandName)
    ? input.title
    : `${input.title} — ${AGENCY.brandName}`;

  const ogLocale = LOCALE_LABELS[input.locale].og;
  const ogAlternateLocales = LOCALES.filter((l) => l !== input.locale).map(
    (l) => LOCALE_LABELS[l].og,
  );

  const rawKey = input.ogSlug || path.replace(/^\//, "").replace(/\//g, "-") || "home";
  const localeSuffix = `-${input.locale}`;
  const strippedKey = rawKey.endsWith(localeSuffix)
    ? rawKey.slice(0, -localeSuffix.length) || "home"
    : rawKey;
  const ogKey = strippedKey.replace(/[^a-zA-Z0-9_-]/g, "-");

  return {
    fullTitle,
    title: input.title,
    description: input.description,
    canonical,
    ogLocale,
    ogAlternateLocales,
    ogType: input.ogType ?? "website",
    ogImage: `${origin}/og/${input.locale}/${ogKey}.png`,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageType: "image/png",
    ogImageAlt: fullTitle,
    alternates: getAlternateUrls(origin, path),
    noindex: Boolean(input.noindex),
  };
}
