import { BriefChrome } from "@/components/pages/BriefRoute";
import { isPrefixedLocaleCode } from "@/i18n/locales";
import { notFound } from "next/navigation";

export default async function LocaleStudyLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isPrefixedLocaleCode(locale)) notFound();
  return (
    <BriefChrome slug={slug} locale={locale}>
      {children}
    </BriefChrome>
  );
}
