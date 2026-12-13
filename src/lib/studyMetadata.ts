import { site } from "@/content/site";
import { getStudy, studies } from "@/content/studies";
import { type LocaleCode, getLocale } from "@/i18n/locales";
import { absoluteUrl, localizedPath } from "@/i18n/paths";
import { getMessages } from "@/i18n/t";
import type { Metadata } from "next";

export function studySlugs(): { slug: string }[] {
  return studies.map((s) => ({ slug: s.slug }));
}

type StudySlug = "internationalization" | "app-shell";

/** Head tags for a study in one language. Unlisted studies stay noindex in every language. */
export function studyMetadata(slug: string, locale: LocaleCode): Metadata {
  const study = getStudy(slug);
  if (!study) return {};
  const text = getMessages(locale).studies[slug as StudySlug];
  const title = text?.title ?? study.title;
  const description = text?.description ?? study.description;
  const ogImage = `/api/og?study=${study.slug}`;
  return {
    title,
    description,
    // Derived from `listed`, the single flip point FR-003 requires. Every study ships
    // unlisted, so this is noindex and nofollow in every language.
    robots: study.listed ? { index: true, follow: true } : { index: false, follow: false },
    alternates: { canonical: localizedPath(locale, `/work/${study.slug}`) },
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
