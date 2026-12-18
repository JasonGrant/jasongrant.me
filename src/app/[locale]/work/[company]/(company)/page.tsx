import { CompanyPage } from "@/components/pages/WorkPages";
import { PREFIXED_LOCALE_CODES, isPrefixedLocaleCode } from "@/i18n/locales";
import { companyParams, workMetadata } from "@/lib/workMetadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: string; company: string }> };

export function generateStaticParams() {
  return PREFIXED_LOCALE_CODES.filter((l) => l !== "ko").flatMap((locale) =>
    companyParams().map((c) => ({ locale, ...c })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, company } = await params;
  return isPrefixedLocaleCode(locale) ? workMetadata(`/work/${company}`, locale) : {};
}

export default async function Page({ params }: Props) {
  const { locale, company } = await params;
  if (!isPrefixedLocaleCode(locale)) notFound();
  return <CompanyPage company={company} locale={locale} />;
}
