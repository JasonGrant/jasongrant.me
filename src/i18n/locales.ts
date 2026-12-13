// The locale registry (specs/010-configuration-bar/data-model.md, "Locale").
// Order is the order the Language row lists them: en first, then the six
// translations. English is served at the root, so its prefix is "".

export const LOCALE_CODES = ["en", "fr", "de", "es", "pt", "it", "ko"] as const;

export type LocaleCode = (typeof LOCALE_CODES)[number];

/** The six prefixed locales, in registry order (route params for `/[locale]`). */
export type PrefixedLocaleCode = Exclude<LocaleCode, "en">;

export interface Locale {
  code: LocaleCode;
  /** The language's name in itself, shown in the Language row. */
  native: string;
  /** URL prefix: "" for English, "/fr" for French, and so on. */
  prefix: "" | `/${PrefixedLocaleCode}`;
  /** Extra font families this locale needs (research R4); [] uses the Latin set. */
  fonts: readonly string[];
  /** Formats a fiscal quarter, e.g. "Q3 2026", "T3 2026", "2026년 3분기". */
  quarter: (q: 1 | 2 | 3 | 4, y: number) => string;
  /** The quarter alone: "Q3", "T3", "3분기". */
  quarterShort: (q: 1 | 2 | 3 | 4) => string;
  /** True keeps the locale's pages out of search (the per-locale fallback, research R11). */
  noindex: boolean;
  /** Open Graph locale tag. */
  ogLocale: string;
}

export const LOCALES: readonly Locale[] = [
  {
    code: "en",
    native: "English",
    prefix: "",
    fonts: [],
    quarter: (q, y) => `Q${q} ${y}`,
    quarterShort: (q) => `Q${q}`,
    noindex: false,
    ogLocale: "en_US",
  },
  {
    code: "fr",
    native: "Français",
    prefix: "/fr",
    fonts: [],
    quarter: (q, y) => `T${q} ${y}`,
    quarterShort: (q) => `T${q}`,
    noindex: false,
    ogLocale: "fr_FR",
  },
  {
    code: "de",
    native: "Deutsch",
    prefix: "/de",
    fonts: [],
    quarter: (q, y) => `Q${q} ${y}`,
    quarterShort: (q) => `Q${q}`,
    noindex: false,
    ogLocale: "de_DE",
  },
  {
    code: "es",
    native: "Español",
    prefix: "/es",
    fonts: [],
    quarter: (q, y) => `T${q} ${y}`,
    quarterShort: (q) => `T${q}`,
    noindex: false,
    ogLocale: "es_ES",
  },
  {
    code: "pt",
    native: "Português",
    prefix: "/pt",
    fonts: [],
    quarter: (q, y) => `T${q} ${y}`,
    quarterShort: (q) => `T${q}`,
    noindex: false,
    ogLocale: "pt_BR",
  },
  {
    code: "it",
    native: "Italiano",
    prefix: "/it",
    fonts: [],
    quarter: (q, y) => `T${q} ${y}`,
    quarterShort: (q) => `T${q}`,
    noindex: false,
    ogLocale: "it_IT",
  },
  {
    code: "ko",
    native: "한국어",
    prefix: "/ko",
    fonts: ["Noto Serif KR", "Noto Sans KR"],
    quarter: (q, y) => `${y}년 ${q}분기`,
    quarterShort: (q) => `${q}분기`,
    noindex: false,
    ogLocale: "ko_KR",
  },
];

/** The six prefixed locales, for `generateStaticParams`. */
export const PREFIXED_LOCALE_CODES = LOCALE_CODES.filter(
  (c): c is PrefixedLocaleCode => c !== "en",
);

export function isLocaleCode(value: string): value is LocaleCode {
  return (LOCALE_CODES as readonly string[]).includes(value);
}

export function isPrefixedLocaleCode(value: string): value is PrefixedLocaleCode {
  return (PREFIXED_LOCALE_CODES as readonly string[]).includes(value);
}

export function getLocale(code: LocaleCode): Locale {
  const found = LOCALES.find((l) => l.code === code);
  if (!found) throw new Error(`Unknown locale: ${code}`);
  return found;
}
