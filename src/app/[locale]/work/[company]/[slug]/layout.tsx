import { BriefChrome } from "@/components/pages/BriefRoute";
import { isPrefixedLocaleCode } from "@/i18n/locales";
import { notFound } from "next/navigation";

export default async function LocaleStudyLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string; company: string; slug: string }>;
}) {
  const { locale, company, slug } = await params;
  if (!isPrefixedLocaleCode(locale)) notFound();
  return (
    <BriefChrome company={company} slug={slug} locale={locale}>
      {children}
    </BriefChrome>
  );
}
