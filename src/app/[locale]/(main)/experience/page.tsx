import { ExperiencePage } from "@/components/pages/ExperiencePage";
import { isPrefixedLocaleCode } from "@/i18n/locales";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isPrefixedLocaleCode(locale)) return {};
  return pageMetadata(locale, "experience");
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isPrefixedLocaleCode(locale)) notFound();
  return <ExperiencePage locale={locale} />;
}
