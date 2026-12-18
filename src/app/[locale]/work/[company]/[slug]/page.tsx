import { BriefRoute } from "@/components/pages/BriefRoute";
import { PREFIXED_LOCALE_CODES, isPrefixedLocaleCode } from "@/i18n/locales";
import { briefSlugs, studyMetadata } from "@/lib/studyMetadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: string; company: string; slug: string }> };

export function generateStaticParams() {
  return PREFIXED_LOCALE_CODES.filter((l) => l !== "ko").flatMap((locale) =>
    briefSlugs().map((s) => ({ locale, ...s })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, company, slug } = await params;
  if (!isPrefixedLocaleCode(locale)) return {};
  return studyMetadata(`/work/${company}/${slug}`, locale);
}

export default async function Page({ params }: Props) {
  const { locale, company, slug } = await params;
  if (!isPrefixedLocaleCode(locale)) notFound();
  return <BriefRoute company={company} slug={slug} locale={locale} />;
}
