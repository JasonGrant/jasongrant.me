import { ChromeShell } from "@/components/shell/ChromeShell";
import { LongformPage } from "@/components/work/LongformPage";
import { ScreensNote } from "@/components/work/ScreensNote";
import { StudyPage } from "@/components/work/StudyPage";
import { Trail } from "@/components/work/Trail";
import { WorkChrome } from "@/components/work/WorkChrome";
import { DEMO_COMPONENTS } from "@/components/work/demos/registry";
import { getStudy } from "@/content/studies";
import { type StudyText, localizeStudy } from "@/content/studies/localize";
import { createFormatter } from "@/i18n/format";
import type { LocaleCode } from "@/i18n/locales";
import { getMessages } from "@/i18n/t";
import { builtEntryByPath, entryText, isReleased } from "@/lib/work";
import { WorkJsonLd } from "@/lib/workJsonLd";
import { notFound } from "next/navigation";

function localizedStudy(slug: string, locale: LocaleCode) {
  const base = getStudy(slug);
  if (!base) return null;
  const texts: Record<string, StudyText | undefined> = getMessages(locale).studies;
  const text = texts[slug];
  return text ? localizeStudy(base, text) : base;
}

/** A study in one language, full or brief. An unknown slug, or one the registry holds back,
 *  is a 404. */
export function StudyRoute({ slug, locale }: { slug: string; locale: LocaleCode }) {
  const entry = builtEntryByPath(`/work/${slug}`);
  if (entry?.kind === "brief") {
    return (
      <>
        <WorkJsonLd entry={entry} locale={locale} />
        <LongformPage entry={entry} locale={locale} demos={DEMO_COMPONENTS} />
      </>
    );
  }
  const study = localizedStudy(slug, locale);
  if (!study || !entry) notFound();
  const m = getMessages(locale);
  return (
    <>
      <WorkJsonLd entry={entry} locale={locale} />
      <Trail entry={entry} locale={locale} />
      <ScreensNote entry={entry} locale={locale} />
      <StudyPage
        study={study}
        top={entryText(entry.id, locale)}
        ctx={{
          glossary: m.glossary,
          ui: m.study,
          f: createFormatter(locale),
          locale,
          released: isReleased(entry),
        }}
      />
    </>
  );
}

/** The chrome around a study, with the section rail built from its headings. */
export function StudyChrome({
  slug,
  locale,
  children,
}: { slug: string; locale: LocaleCode; children: React.ReactNode }) {
  const entry = builtEntryByPath(`/work/${slug}`);
  if (entry?.kind === "brief") {
    return (
      <WorkChrome entry={entry} locale={locale}>
        {children}
      </WorkChrome>
    );
  }
  const study = localizedStudy(slug, locale);
  const sections =
    study?.blocks
      .filter((b) => b.kind === "prose")
      .map((b) => ({
        id: b.id,
        label: b.navLabel ?? b.heading.split(":")[0].trim(),
      })) ?? [];
  return (
    <ChromeShell locale={locale} sections={sections}>
      {children}
    </ChromeShell>
  );
}
