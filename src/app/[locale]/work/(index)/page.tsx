import { WorkIndexPage } from "@/components/pages/WorkPages";
import { isPrefixedLocaleCode } from "@/i18n/locales";
import { workMetadata } from "@/lib/workMetadata";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return isPrefixedLocaleCode(locale) ? workMetadata("/work", locale) : {};
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isPrefixedLocaleCode(locale)) notFound();
  return <WorkIndexPage locale={locale} />;
}
