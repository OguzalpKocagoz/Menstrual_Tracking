import { getDayOfMonth, getMonth, getYear, isUserError, type ISODate } from "@/core";
import type { Messages } from "./tr";

/**
 * Dile bağlı saf yardımcılar. React'e ve native modüllere bağlı değiller;
 * Node'da test edilebilsinler diye sağlayıcıdan (`index.tsx`) ayrı duruyorlar.
 */

export type Locale = "tr" | "en" | "en-GB" | "es" | "pt-BR" | "de" | "fr" | "it" | "ar";
export type LanguagePreference = "auto" | Locale;

export const LOCALES: readonly Locale[] = ["tr", "en", "en-GB", "es", "pt-BR", "de", "fr", "it", "ar"];

/** Dil adları her dilde kendi dilinde yazılır; kullanıcı dilini tanıyabilsin. */
export const LOCALE_NAMES: Record<Locale, string> = {
  tr: "Türkçe",
  en: "English (US)",
  "en-GB": "English (UK)",
  es: "Español",
  "pt-BR": "Português (Brasil)",
  de: "Deutsch",
  fr: "Français",
  it: "Italiano",
  ar: "العربية",
};

/** Sağdan sola yazılan diller; ekran düzeni de aynalanır. */
export const RTL_LOCALES: ReadonlySet<Locale> = new Set<Locale>(["ar"]);

/** Ondalık ayracı virgül olan diller ("1,8"). */
const DECIMAL_COMMA: ReadonlySet<Locale> = new Set<Locale>(["tr", "es", "pt-BR", "de", "fr", "it"]);

/** İngiliz yazımı ve gün-ay tarih sırası kullanan bölgeler. */
const BRITISH_REGIONS = new Set(["GB", "IE", "AU", "NZ", "ZA", "IN"]);

export function isLanguagePreference(value: unknown): value is LanguagePreference {
  return value === "auto" || (LOCALES as readonly unknown[]).includes(value);
}

/**
 * "auto" telefonun dilini izler. Desteklenmeyen bir dilde İngilizce: en geniş
 * kitleye hitap eden dil. İngilizce telefonlarda bölge İngiltere/İrlanda/
 * Avustralya gibi bir yerse İngiliz İngilizcesi; Portekizce her zaman Brezilya.
 */
export function resolveLocale(
  preference: LanguagePreference,
  deviceLanguage: string | null,
  deviceRegion: string | null = null,
): Locale {
  if (preference !== "auto") return preference;
  switch (deviceLanguage) {
    case "tr":
    case "es":
    case "de":
    case "fr":
    case "it":
    case "ar":
      return deviceLanguage;
    case "pt":
      return "pt-BR";
    case "en":
      return deviceRegion && BRITISH_REGIONS.has(deviceRegion) ? "en-GB" : "en";
    default:
      return "en";
  }
}

/** Bir ondalık, dile göre ayraçla: "1,8" / "1.8". */
export function formatDecimal(value: number, locale: Locale): string {
  const text = (Math.round(value * 10) / 10).toFixed(1).replace(/\.0$/, "");
  return DECIMAL_COMMA.has(locale) ? text.replace(".", ",") : text;
}

export interface Formatters {
  /** "26 Kasım 2026" / "November 26, 2026" */
  date: (date: ISODate) => string;
  /** "26 Kasım" / "Nov 26" */
  shortDate: (date: ISODate) => string;
  /** "Kasım 2026" / "November 2026" */
  month: (year: number, month: number) => string;
  /** "yarın", "3 gün sonra" / "tomorrow", "in 3 days" */
  relativeDays: (days: number) => string;
}

export function createFormatters(t: Messages): Formatters {
  const monthName = (month: number) => t.dates.months[month - 1] ?? "";
  return {
    date: (date) => t.dates.long(getDayOfMonth(date), monthName(getMonth(date)), getYear(date)),
    shortDate: (date) => t.dates.short(getDayOfMonth(date), monthName(getMonth(date))),
    month: (year, month) => t.dates.monthYear(monthName(month), year),
    relativeDays: (days) => t.dates.relative(days),
  };
}

/**
 * Ekranda gösterilecek hata metni.
 *
 * Yalnızca bilerek fırlatılmış `UserError`'lar çevrilip gösterilir; beklenmeyen
 * bir arızanın (ör. SQLite) ham metni kullanıcıya çıkmaz.
 */
export function describeError(t: Messages, error: unknown, fallback: string = t.errors.unexpected): string {
  if (!isUserError(error)) return fallback;
  const { code, params } = error;
  switch (code) {
    case "periodTooLong":
      return t.errors.periodTooLong(params.max ?? 0);
    case "lengthRange":
      return t.errors.lengthRange(params.field ?? "cycleLength", params.min ?? 0, params.max ?? 0);
    default:
      return t.errors[code];
  }
}
