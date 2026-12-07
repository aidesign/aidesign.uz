export const LOCALES = ["uz", "ru", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "uz";

export const LOCALE_LABELS: Record<Locale, { short: string; native: string; og: string }> = {
  uz: { short: "UZ", native: "Oʻzbekcha", og: "uz_UZ" },
  ru: { short: "RU", native: "Русский", og: "ru_RU" },
  en: { short: "EN", native: "English", og: "en_US" },
};

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "uz" || value === "ru" || value === "en";
}

export function normalizePathname(pathname: string): string {
  const withLeading = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (withLeading === "/") return "/";
  return withLeading.replace(/\/+$/, "") || "/";
}

export function stripLocalePrefix(pathname: string): string {
  const normalized = normalizePathname(pathname);
  if (normalized === "/ru" || normalized === "/en") {
    return "/";
  }
  if (normalized.startsWith("/ru/")) {
    return normalized.slice(3) || "/";
  }
  if (normalized.startsWith("/en/")) {
    return normalized.slice(3) || "/";
  }
  return normalized;
}

export function getLocaleFromPath(pathname: string): Locale {
  const normalized = normalizePathname(pathname);
  if (normalized === "/ru" || normalized.startsWith("/ru/")) return "ru";
  if (normalized === "/en" || normalized.startsWith("/en/")) return "en";
  return "uz";
}

export function localizePath(locale: Locale, path: string): string {
  const basePath = stripLocalePrefix(path);
  if (locale === DEFAULT_LOCALE) {
    return basePath;
  }
  return basePath === "/" ? `/${locale}` : `/${locale}${basePath}`;
}

export function normalizeOrigin(origin: string): string {
  return origin.replace(/\/+$/, "");
}

export interface AlternateLink {
  hreflang: Locale | "x-default";
  href: string;
}

export function getAlternateUrls(origin: string, pathname: string): AlternateLink[] {
  const cleanOrigin = normalizeOrigin(origin);
  const basePath = stripLocalePrefix(pathname);

  const localeLinks: AlternateLink[] = LOCALES.map((loc) => {
    const localized = localizePath(loc, basePath);
    return {
      hreflang: loc,
      href: `${cleanOrigin}${localized === "/" ? "/" : localized}`,
    };
  });

  const defaultHref = `${cleanOrigin}${basePath === "/" ? "/" : basePath}`;
  return [...localeLinks, { hreflang: "x-default", href: defaultHref }];
}
