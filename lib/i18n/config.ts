// ============================================================
// i18n configuration — shared by the proxy (edge) and the app.
// Keep this file free of server-only imports so the proxy can use it.
// ============================================================

export const locales = ["en", "hu"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

// Cookie the proxy sets (and the language switcher updates) to remember
// the visitor's chosen/detected language across visits.
export const LOCALE_COOKIE = "NEXT_LOCALE";

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

// Map an ISO-3166 country code (from the Vercel geo header) to a locale.
// Hungary → Hungarian, everywhere else → English.
export function localeForCountry(country: string | undefined | null): Locale {
  return country?.toUpperCase() === "HU" ? "hu" : defaultLocale;
}
