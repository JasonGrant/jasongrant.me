import { ChromeShell } from "@/components/shell/ChromeShell";
import { MoreFrom } from "@/components/work/MoreFrom";
import { ScreensNote } from "@/components/work/ScreensNote";
import { StudyPage } from "@/components/work/StudyPage";
import { Trail } from "@/components/work/Trail";
import "@/components/work/replica/replica-tokens.css";
import { getStudy } from "@/content/studies";
import { type StudyText, localizeStudy } from "@/content/studies/localize";
import { createFormatter } from "@/i18n/format";
import type { LocaleCode } from "@/i18n/locales";
import { getMessages } from "@/i18n/t";
import { builtEntryByPath, entryText, isReleased } from "@/lib/work";
import { WorkJsonLd } from "@/lib/workJsonLd";
import { notFound } from "next/navigation";

// The two full studies have an address each, outside /work/[slug]. A route loads the styles of
// everything it can show, and theirs are ten times a short study's: sharing one route cost every
// short study a network round trip before it could paint (feature 011).

export type FullStudySlug = "internationalization" | "app-shell";

/** Where each full study lives, under its company (feature 013). */
export const FULL_STUDY_PATHS: Record<FullStudySlug, string> = {
  internationalization: "/work/klaviyo/internationalization",
  "app-shell": "/work/hi-marley/app-shell",
};

function localizedStudy(slug: FullStudySlug, locale: LocaleCode) {
  const base = getStudy(slug);
  if (!base) return null;
  const texts: Record<string, StudyText | undefined> = getMessages(locale).studies;
  const text = texts[slug];
  return text ? localizeStudy(base, text) : base;
}

/** A full study in one language, with the chrome and the section rail built from its headings. */
export function FullStudyRoute({ slug, locale }: { slug: FullStudySlug; locale: LocaleCode }) {
  const entry = builtEntryByPath(FULL_STUDY_PATHS[slug]);
  const study = localizedStudy(slug, locale);
  if (!study || !entry) notFound();
  const m = getMessages(locale);
  const sections = study.blocks
    .filter((b) => b.kind === "prose")
    .map((b) => ({ id: b.id, label: b.navLabel ?? b.heading.split(":")[0].trim() }));
  return (
    <ChromeShell locale={locale} sections={sections}>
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
      <MoreFrom entry={entry} locale={locale} />
    </ChromeShell>
  );
}
