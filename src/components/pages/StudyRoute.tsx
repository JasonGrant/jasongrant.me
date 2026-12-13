import { ChromeShell } from "@/components/shell/ChromeShell";
import { StudyPage } from "@/components/work/StudyPage";
import { getStudy } from "@/content/studies";
import { localizeStudy } from "@/content/studies/localize";
import { createFormatter } from "@/i18n/format";
import type { LocaleCode } from "@/i18n/locales";
import { getMessages } from "@/i18n/t";
import { notFound } from "next/navigation";

type StudySlug = "internationalization" | "app-shell";

function localizedStudy(slug: string, locale: LocaleCode) {
  const base = getStudy(slug);
  if (!base) return null;
  const m = getMessages(locale);
  const text = m.studies[slug as StudySlug];
  return text ? localizeStudy(base, text) : base;
}

/** The study page for one language. Unknown slugs 404. */
export function StudyRoute({ slug, locale }: { slug: string; locale: LocaleCode }) {
  const study = localizedStudy(slug, locale);
  if (!study) notFound();
  const m = getMessages(locale);
  return (
    <StudyPage
      study={study}
      ctx={{ glossary: m.glossary, ui: m.study, f: createFormatter(locale) }}
    />
  );
}

/** The chrome around a study, with the section rail built from the study's prose spine. */
export function StudyChrome({
  slug,
  locale,
  children,
}: { slug: string; locale: LocaleCode; children: React.ReactNode }) {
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
