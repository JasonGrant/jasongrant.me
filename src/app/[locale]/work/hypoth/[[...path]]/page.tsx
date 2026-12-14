import { WorkTreePage } from "@/components/pages/WorkPages";
import { PREFIXED_LOCALE_CODES, isPrefixedLocaleCode } from "@/i18n/locales";
import { treeMetadata, workTreeParams } from "@/lib/workMetadata";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: string; path?: string[] }> };

// Korean has its own tree. An unknown path calls notFound() rather than setting
// `dynamicParams = false`, which would skip the styled 404 (feature 010, spike T002).
export function generateStaticParams() {
  return PREFIXED_LOCALE_CODES.filter((l) => l !== "ko").flatMap((locale) =>
    workTreeParams().map(({ path }) => ({ locale, path })),
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, path } = await params;
  return isPrefixedLocaleCode(locale) ? treeMetadata(path, locale) : {};
}

export default async function Page({ params }: Props) {
  const { locale, path } = await params;
  if (!isPrefixedLocaleCode(locale)) notFound();
  return <WorkTreePage path={path} locale={locale} />;
}
