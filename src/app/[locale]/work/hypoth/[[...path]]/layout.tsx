import { WorkTreeChrome } from "@/components/pages/WorkPages";
import { isPrefixedLocaleCode } from "@/i18n/locales";
import { notFound } from "next/navigation";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string; path?: string[] }>;
};

export default async function Layout({ children, params }: Props) {
  const { locale, path } = await params;
  if (!isPrefixedLocaleCode(locale)) notFound();
  return (
    <WorkTreeChrome path={path} locale={locale}>
      {children}
    </WorkTreeChrome>
  );
}
