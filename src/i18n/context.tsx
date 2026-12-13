"use client";

import { createContext, useContext, useMemo } from "react";
import { type Formatter, createFormatter } from "./format";
import type { LocaleCode } from "./locales";
import type { Messages } from "./messages/en";

// What client components in the chrome need: the page's language, a formatter and the
// slices of the catalog they print. The page column never reads this; server components
// get their messages from getMessages directly (research R2).
export interface LocaleContextValue {
  locale: LocaleCode;
  chrome: Messages["chrome"];
  config: Messages["config"];
  ask: Messages["ask"];
  formatter: Formatter;
}

const Ctx = createContext<LocaleContextValue | null>(null);

// The slices are strings only, so they cross the server/client boundary; the formatter is
// rebuilt here from the language code.
export function LocaleProvider({
  locale,
  chrome,
  config,
  ask,
  children,
}: {
  locale: LocaleCode;
  chrome: Messages["chrome"];
  config: Messages["config"];
  ask: Messages["ask"];
  children: React.ReactNode;
}) {
  const value = useMemo(
    () => ({ locale, chrome, config, ask, formatter: createFormatter(locale) }),
    [locale, chrome, config, ask],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLocale(): LocaleContextValue {
  const v = useContext(Ctx);
  if (!v) throw new Error("useLocale must be used inside <LocaleProvider>");
  return v;
}
