import { site } from "@/content/site";
import { getStudy } from "@/content/studies";
import type { StudyText } from "@/content/studies/localize";
import { workEntries } from "@/content/work";
import { type LocaleCode, getLocale } from "@/i18n/locales";
import { absoluteUrl } from "@/i18n/paths";
import { getMessages } from "@/i18n/t";
import { builtEntryByPath, isBuilt } from "@/lib/work";
import { workMetadata, workSearchMetadata } from "@/lib/workMetadata";
import type { Metadata } from "next";

/** Every built study directly under /work, full or brief. */
export function studySlugs(): { slug: string }[] {
  return workEntries
    .filter((e) => isBuilt(e) && (e.kind === "full" || e.kind === "brief"))
    .map((e) => ({ slug: e.path.slice("/work/".length) }));
}

/** Head tags for a study in one language. An unlisted study is noindex in every one. */
export function studyMetadata(slug: string, locale: LocaleCode): Metadata {
  const entry = builtEntryByPath(`/work/${slug}`);
  if (entry?.kind === "brief") return workMetadata(entry.path, locale);
  const study = getStudy(slug);
  if (!study || !entry) return {};
  const texts: Record<string, StudyText | undefined> = getMessages(locale).studies;
  const text = texts[slug];
  const title = text?.title ?? study.title;
  const description = text?.description ?? study.description;
  const ogImage = `/api/og?study=${study.slug}`;
  return {
    title,
    description,
    // Robots, canonical and language alternates follow the entry's state in the registry.
    ...workSearchMetadata(entry, locale),
    openGraph: {
      title,
      description,
      url: absoluteUrl(locale, `/work/${study.slug}`),
      siteName: site.title,
      images: [{ url: ogImage, width: 1200, height: 630 }],
      locale: getLocale(locale).ogLocale,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
