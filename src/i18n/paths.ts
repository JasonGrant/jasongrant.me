import { type LocaleCode, getLocale, isPrefixedLocaleCode } from "./locales";

/** "/experience" in French is "/fr/experience"; English stays at the root. */
export function localizedPath(code: LocaleCode, path: string): string {
  const prefix = getLocale(code).prefix;
  if (path === "/" || path === "") return prefix === "" ? "/" : prefix;
  return `${prefix}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Splits a pathname into its locale and the unprefixed route. */
export function splitLocalePath(pathname: string): { locale: LocaleCode; path: string } {
  const seg = pathname.split("/")[1] ?? "";
  if (isPrefixedLocaleCode(seg)) {
    const rest = pathname.slice(seg.length + 1);
    return { locale: seg, path: rest === "" ? "/" : rest };
  }
  return { locale: "en", path: pathname === "" ? "/" : pathname };
}

export const SITE_URL = "https://jasongrant.me";

/** Absolute URL of a route in a locale, without a trailing slash except for the root. */
export function absoluteUrl(code: LocaleCode, path: string): string {
  const p = localizedPath(code, path);
  return p === "/" ? SITE_URL : `${SITE_URL}${p}`;
}
