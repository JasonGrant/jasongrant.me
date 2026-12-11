import "@/components/work/replica/replica-tokens.css";
import { StudyChrome } from "@/components/pages/StudyRoute";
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
    <StudyChrome slug={slug} locale={locale}>
      {children}
    </StudyChrome>
  );
}
