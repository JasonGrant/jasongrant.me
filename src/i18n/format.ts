// The one formatter for every number, percentage, date, range, list, plural, unit, compact
// number and currency on in-scope routes (FR-015, research R3). Built on Intl, so no
// dependency. A Formatter is created per locale; pass it where a value is printed.

import { type LocaleCode, getLocale } from "./locales";

export interface Formatter {
  /** BCP 47 tag, e.g. "pt-BR". */
  readonly tag: string;
  readonly code: LocaleCode;
  number(value: number, options?: Intl.NumberFormatOptions): string;
  /** +0.7% style. `fraction` is 0.007 for 0.7%. */
  signedPercent(fraction: number, maximumFractionDigits?: number): string;
  percent(fraction: number, maximumFractionDigits?: number): string;
  /** "May 2026" (short month by default). Month is 1 to 12. */
  monthYear(year: number, month: number, style?: "short" | "long"): string;
  /** "19 May 2026" in the language's medium date style. */
  date(year: number, month: number, day: number): string;
  /** "2021–2025", with `presentLabel` standing in when `to` is "present". */
  yearRange(from: number, to: number | "present", presentLabel: string): string;
  /** "A, B and C" in the page's language. */
  list(items: readonly string[], style?: "conjunction" | "disjunction"): string;
  /** Picks a plural form with the language's rules. */
  plural(
    n: number,
    forms: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string },
  ): string;
  /** "5 min", "12 px", with long/short/narrow unit names. */
  unit(value: number, unit: string, display?: "long" | "short" | "narrow"): string;
  currency(value: number, currency: string): string;
  compact(value: number): string;
  compactCurrency(value: number, currency: string): string;
  /** "Q3 2026", "T3 2026", "2026년 3분기". */
  quarter(q: 1 | 2 | 3 | 4, year: number): string;
  /** "Q3", "T3", "3분기". */
  quarterShort(q: 1 | 2 | 3 | 4): string;
  /** Words in a string, counted with the language's own word boundaries. */
  wordCount(text: string): number;
  /** Whole minutes to read `words`, at least 1. */
  readingMinutes(words: number): number;
  /** "40 seconds" under a minute and a half, else "3 minutes", in the page's language. */
  readingTime(words: number): string;
}

// Words per minute. CJK reading is counted in the same words the segmenter finds.
const WORDS_PER_MINUTE = 230;

const cache = new Map<LocaleCode, Formatter>();

export function createFormatter(code: LocaleCode): Formatter {
  const hit = cache.get(code);
  if (hit) return hit;
  const locale = getLocale(code);
  const tag = locale.ogLocale.replace("_", "-");
  const segmenter =
    typeof Intl !== "undefined" && "Segmenter" in Intl
      ? new Intl.Segmenter(tag, { granularity: "word" })
      : null;
  const plurals = new Intl.PluralRules(tag);

  const f: Formatter = {
    tag,
    code,
    number: (value, options) => new Intl.NumberFormat(tag, options).format(value),
    signedPercent: (fraction, maximumFractionDigits = 1) =>
      new Intl.NumberFormat(tag, {
        style: "percent",
        signDisplay: "exceptZero",
        maximumFractionDigits,
      }).format(fraction),
    percent: (fraction, maximumFractionDigits = 0) =>
      new Intl.NumberFormat(tag, { style: "percent", maximumFractionDigits }).format(fraction),
    monthYear: (year, month, style = "short") =>
      new Intl.DateTimeFormat(tag, { month: style, year: "numeric", timeZone: "UTC" }).format(
        new Date(Date.UTC(year, month - 1, 1)),
      ),
    date: (year, month, day) =>
      new Intl.DateTimeFormat(tag, { dateStyle: "medium", timeZone: "UTC" }).format(
        new Date(Date.UTC(year, month - 1, day)),
      ),
    yearRange: (from, to, presentLabel) =>
      `${f.number(from, { useGrouping: false })}–${
        to === "present" ? presentLabel : f.number(to, { useGrouping: false })
      }`,
    list: (items, style = "conjunction") =>
      new Intl.ListFormat(tag, { style: "long", type: style }).format(items),
    plural: (n, forms) => forms[plurals.select(n)] ?? forms.other,
    unit: (value, unit, display = "short") =>
      new Intl.NumberFormat(tag, { style: "unit", unit, unitDisplay: display }).format(value),
    currency: (value, currency) =>
      new Intl.NumberFormat(tag, { style: "currency", currency }).format(value),
    compact: (value) =>
      new Intl.NumberFormat(tag, { notation: "compact", maximumFractionDigits: 1 }).format(value),
    compactCurrency: (value, currency) =>
      new Intl.NumberFormat(tag, {
        style: "currency",
        currency,
        notation: "compact",
        maximumFractionDigits: 1,
      }).format(value),
    quarter: (q, year) => locale.quarter(q, year),
    quarterShort: (q) => locale.quarterShort(q),
    wordCount: (text) => {
      if (segmenter) {
        let n = 0;
        for (const part of segmenter.segment(text)) if (part.isWordLike) n++;
        return n;
      }
      return text.split(/\s+/).filter(Boolean).length;
    },
    readingMinutes: (words) => Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
    readingTime: (words) => {
      const minutes = words / WORDS_PER_MINUTE;
      if (minutes < 1.5) {
        const seconds = Math.max(10, Math.round((minutes * 60) / 10) * 10);
        return new Intl.NumberFormat(tag, {
          style: "unit",
          unit: "second",
          unitDisplay: "long",
        }).format(seconds);
      }
      return new Intl.NumberFormat(tag, {
        style: "unit",
        unit: "minute",
        unitDisplay: "long",
      }).format(Math.round(minutes));
    },
  };
  cache.set(code, f);
  return f;
}
