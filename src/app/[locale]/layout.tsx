import "@/styles/globals.css";

import { NotFoundProvider } from "@/components/chrome/NotFoundContext";
import { notFoundText } from "@/components/chrome/NotFoundPage";
import { RootShell } from "@/components/shell/RootShell";
import { PREFIXED_LOCALE_CODES, isPrefixedLocaleCode } from "@/i18n/locales";
import { baseMetadata } from "@/lib/metadata";
import type { Metadata, Viewport } from "next";

// The six translated languages render under /{locale}. Each root layout sets its own <html lang>,
// which is why the English tree lives in (en) with a root layout of its own (research R1).

// Not `dynamicParams = false`: a miss on that setting skips every not-found.tsx and shows
// Next's unstyled default (found in the T002 spike). The page checks the prefix itself and
// calls notFound(), so an unknown prefix gets the styled 404 inside this layout.
export function generateStaticParams() {
  // Korean has its own tree under /ko.
  return PREFIXED_LOCALE_CODES.filter((l) => l !== "ko").map((locale) => ({ locale }));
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
    <RootShell locale={code}>
      <NotFoundProvider text={notFoundText(code)}>{children}</NotFoundProvider>
    </RootShell>
  );
}
