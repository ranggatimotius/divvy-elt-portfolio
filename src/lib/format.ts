import type { Locale } from "./i18n";

export function formatInt(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-US").format(value);
}

export function formatDec(value: number, locale: Locale, decimals = 2): string {
  return new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatCompact(value: number, locale: Locale): string {
  if (value >= 1_000_000) {
    return `${formatDec(value / 1_000_000, locale, 2)}M`;
  }
  if (value >= 1_000) {
    return `${Math.round(value / 1_000)}${locale === "id" ? "rb" : "k"}`;
  }
  return formatInt(value, locale);
}
