import { CompanyChrome } from "@/components/pages/WorkPages";
import { isPrefixedLocaleCode } from "@/i18n/locales";
import { notFound } from "next/navigation";

export default async function LocaleCompanyLayout({
  children,
  params,
}: { children: React.ReactNode; params: Promise<{ locale: string; company: string }> }) {
  const { locale, company } = await params;
  if (!isPrefixedLocaleCode(locale)) notFound();
  return (
    <CompanyChrome company={company} locale={locale}>
      {children}
    </CompanyChrome>
  );
}
