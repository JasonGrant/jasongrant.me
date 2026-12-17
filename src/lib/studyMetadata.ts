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

/** Every built short study, as /work/<company>/<slug>. The two full ones have routes of their
 *  own (research R1). */
export function briefSlugs(): { company: string; slug: string }[] {
  return workEntries
    .filter((e) => isBuilt(e) && e.kind === "brief")
    .map((e) => {
      const [, , company, slug] = e.path.split("/");
      return { company, slug };
    });
}

/** Head tags for a study in one language, by its English path. An unlisted study is noindex in
 *  every one. */
export function studyMetadata(path: string, locale: LocaleCode): Metadata {
  const entry = builtEntryByPath(path);
  if (entry?.kind === "brief") return workMetadata(entry.path, locale);
  const slug = path.split("/").pop() ?? "";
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
      url: absoluteUrl(locale, entry.path),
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
