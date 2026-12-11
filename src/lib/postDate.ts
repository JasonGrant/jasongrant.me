import type { Formatter } from "@/i18n/format";

/** "2026-05-19" to "May 2026" in the formatter's language. */
export function postMonthYear(isoDate: string, f: Formatter): string {
  const [y, mo] = isoDate.split("-").map(Number);
  return f.monthYear(y, mo);
}
