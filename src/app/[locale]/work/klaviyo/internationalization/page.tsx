import { FullStudyRoute } from "@/components/pages/FullStudyRoute";
import { PREFIXED_LOCALE_CODES, isPrefixedLocaleCode } from "@/i18n/locales";
import { studyMetadata } from "@/lib/studyMetadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return PREFIXED_LOCALE_CODES.filter((l) => l !== "ko").map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return isPrefixedLocaleCode(locale)
    ? studyMetadata("/work/klaviyo/internationalization", locale)
    : {};
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isPrefixedLocaleCode(locale)) notFound();
  return <FullStudyRoute slug="internationalization" locale={locale} />;
}
