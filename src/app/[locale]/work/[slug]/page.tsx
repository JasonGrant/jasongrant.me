import { BriefRoute } from "@/components/pages/BriefRoute";
import { PREFIXED_LOCALE_CODES, isPrefixedLocaleCode } from "@/i18n/locales";
import { briefSlugs, studyMetadata } from "@/lib/studyMetadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return PREFIXED_LOCALE_CODES.filter((l) => l !== "ko").flatMap((locale) =>
    briefSlugs().map(({ slug }) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isPrefixedLocaleCode(locale)) return {};
  return studyMetadata(slug, locale);
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  if (!isPrefixedLocaleCode(locale)) notFound();
  return <BriefRoute slug={slug} locale={locale} />;
}
