export type Locale = "ar" | "fr" | "en";

export const AVAILABLE_LOCALES: Locale[] = ["ar", "fr", "en"];

export const DEFAULT_LOCALE: Locale = "ar";

export const LOCALE_STORAGE_KEY = "nidaa_locale";

export function isValidLocale(value: unknown): value is Locale {
  return value === "ar" || value === "fr" || value === "en";
}

export function getSavedLocale(): Locale {
  if (typeof window === "undefined") {
    return DEFAULT_LOCALE;
  }

  const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);

  if (isValidLocale(saved)) {
    return saved;
  }

  return DEFAULT_LOCALE;
}

export function setSavedLocale(locale: Locale) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
}