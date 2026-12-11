import { HomePage } from "@/components/pages/HomePage";
import { isPrefixedLocaleCode } from "@/i18n/locales";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isPrefixedLocaleCode(locale)) return {};
  return pageMetadata(locale, "home");
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isPrefixedLocaleCode(locale)) notFound();
  return <HomePage locale={locale} />;
}
