import { ChromeShell } from "@/components/shell/ChromeShell";
import { LongformPage } from "@/components/work/LongformPage";
import { WorkChrome } from "@/components/work/WorkChrome";
import { DEMO_COMPONENTS } from "@/components/work/demos/registry";
import type { LocaleCode } from "@/i18n/locales";
import { builtEntryByPath } from "@/lib/work";
import { WorkJsonLd } from "@/lib/workJsonLd";
import { notFound } from "next/navigation";

function briefBySlug(slug: string) {
  const entry = builtEntryByPath(`/work/${slug}`);
  return entry?.kind === "brief" ? entry : undefined;
}

/** A short study in one language. An unknown slug, or one the registry holds back, is a 404. */
export function BriefRoute({ slug, locale }: { slug: string; locale: LocaleCode }) {
  const entry = briefBySlug(slug);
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
  slug,
  locale,
  children,
}: { slug: string; locale: LocaleCode; children: React.ReactNode }) {
  const entry = briefBySlug(slug);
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
