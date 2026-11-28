export const locales = ["ms", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ms";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function localized(
  ms: string,
  en: string,
  locale: Locale,
): string {
  return locale === "en" && en.trim() ? en : ms;
}

export function localePath(locale: Locale, path = ""): string {
  const clean = path.replace(/^\/+/, "");
  return clean ? `/${locale}/${clean}` : `/${locale}`;
}

export function otherLocale(locale: Locale): Locale {
  return locale === "ms" ? "en" : "ms";
}
