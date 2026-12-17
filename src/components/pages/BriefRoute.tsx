import { ChromeShell } from "@/components/shell/ChromeShell";
import { LongformPage } from "@/components/work/LongformPage";
import { WorkChrome } from "@/components/work/WorkChrome";
import { DEMO_COMPONENTS } from "@/components/work/demos/registry";
import type { LocaleCode } from "@/i18n/locales";
import { builtEntryByPath } from "@/lib/work";
import { WorkJsonLd } from "@/lib/workJsonLd";
import { notFound } from "next/navigation";

export interface BriefParams {
  company: string;
  slug: string;
}

function briefBySlug({ company, slug }: BriefParams) {
  const entry = builtEntryByPath(`/work/${company}/${slug}`);
  return entry?.kind === "brief" ? entry : undefined;
}

/** A short study in one language. An unknown address, or one the registry holds back, is a 404.
 *  An old flat address (/work/<slug>) never reaches here: it is not a company (FR-008). */
export function BriefRoute({ locale, ...params }: BriefParams & { locale: LocaleCode }) {
  const entry = briefBySlug(params);
  if (!entry) notFound();
  return (
    <>
      <WorkJsonLd entry={entry} locale={locale} />
      <LongformPage entry={entry} locale={locale} demos={DEMO_COMPONENTS} />
    </>
  );
}

/** The chrome around a short study. A 404 gets it too, without a section rail. */
export function BriefChrome({
  locale,
  children,
  ...params
}: BriefParams & { locale: LocaleCode; children: React.ReactNode }) {
  const entry = briefBySlug(params);
  return entry ? (
    <WorkChrome entry={entry} locale={locale}>
      {children}
    </WorkChrome>
  ) : (
    <ChromeShell locale={locale} sections={[]}>
      {children}
    </ChromeShell>
  );
}
