import { ChromeShell } from "@/components/shell/ChromeShell";
import { isPrefixedLocaleCode } from "@/i18n/locales";
import { notFound } from "next/navigation";

export default async function LocaleMainLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isPrefixedLocaleCode(locale)) notFound();
  return <ChromeShell locale={locale}>{children}</ChromeShell>;
}
