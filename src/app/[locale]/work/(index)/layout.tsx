import { WorkIndexChrome } from "@/components/pages/WorkPages";
import { isPrefixedLocaleCode } from "@/i18n/locales";
import { notFound } from "next/navigation";

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export default async function Layout({ children, params }: Props) {
  const { locale } = await params;
  if (!isPrefixedLocaleCode(locale)) notFound();
  return <WorkIndexChrome locale={locale}>{children}</WorkIndexChrome>;
}
