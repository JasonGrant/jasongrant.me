import "@/styles/globals.css";

import { RootShell } from "@/components/shell/RootShell";
import { PREFIXED_LOCALE_CODES, isPrefixedLocaleCode } from "@/i18n/locales";
import { notoSansKR, notoSerifKR } from "@/lib/fontsKo";
import { baseMetadata } from "@/lib/metadata";
import classNames from "classnames";
import type { Metadata, Viewport } from "next";

// Route spike for feature 010 (research R1, task T002). The six non-English locales render
// under /{locale}. Each root layout sets its own <html lang>, which is why the English tree
// lives in (en) with a root layout of its own. T006 replaces this body with the shared
// RootShell; src/i18n/locales.ts (T004) will supply the list.

// Not `dynamicParams = false`: a miss on that setting skips every not-found.tsx and shows
// Next's unstyled default (found in the T002 spike). The page checks the prefix itself and
// calls notFound(), so an unknown prefix gets the styled 404 inside this layout.
export function generateStaticParams() {
  return PREFIXED_LOCALE_CODES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return baseMetadata(isPrefixedLocaleCode(locale) ? locale : "en");
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#15120D",
};

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  const code = isPrefixedLocaleCode(locale) ? locale : "en";
  return (
    <RootShell
      locale={code}
      className={code === "ko" ? classNames(notoSerifKR.variable, notoSansKR.variable) : undefined}
    >
      {children}
    </RootShell>
  );
}
