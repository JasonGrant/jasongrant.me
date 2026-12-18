import { site } from "@/content/site";
import { workEntries } from "@/content/work";
import type { WorkEntry } from "@/content/work/types";
import { type LocaleCode, getLocale } from "@/i18n/locales";
import { absoluteUrl, localizedPath } from "@/i18n/paths";
import { languageAlternates } from "@/lib/metadata";
import { builtEntryByPath, entryText, isBuilt, isReleased } from "@/lib/work";
import type { Metadata } from "next";

/** Search rules for any page under /work: a released page is indexable and names its other
 *  languages; an unlisted one is kept out of search in every language. */
export function workSearchMetadata(
  entry: WorkEntry,
  locale: LocaleCode,
): Pick<Metadata, "robots" | "alternates"> {
  const released = isReleased(entry);
  return {
    robots: released ? { index: true, follow: true } : { index: false, follow: false },
    alternates: {
      canonical: localizedPath(locale, entry.path),
      ...(released ? { languages: languageAlternates(entry.path) } : {}),
    },
  };
}

export function workMetadata(path: string, locale: LocaleCode): Metadata {
  const entry = builtEntryByPath(path);
  const text = entry && entryText(entry.id, locale);
  if (!entry || !text) return {};
  const image = `/api/og?work=${encodeURIComponent(entry.id)}`;
  return {
    title: text.title,
    description: text.result,
    ...workSearchMetadata(entry, locale),
    openGraph: {
      title: text.title,
      description: text.result,
      url: absoluteUrl(locale, entry.path),
      siteName: site.title,
      images: [{ url: image, width: 1200, height: 630 }],
      locale: getLocale(locale).ogLocale,
      ...(entry.published
        ? { type: "article", publishedTime: entry.published, authors: [site.baseURL] }
        : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title: text.title,
      description: text.result,
      images: [image],
    },
  };
}

/** Static params for /work/[company]: every company page that is built. */
export function companyParams(): { company: string }[] {
  return workEntries
    .filter((e) => isBuilt(e) && e.kind === "company")
    .map((e) => ({ company: e.path.split("/")[2] }));
}

export const treeMetadata = (path: string[] | undefined, locale: LocaleCode): Metadata =>
  workMetadata(["/work/hypoth", ...(path ?? [])].join("/"), locale);

/** Static params for the catch-all under /work/hypoth: every built entry there. */
export function workTreeParams(): { path: string[] }[] {
  return workEntries
    .filter((e) => isBuilt(e) && (e.path === "/work/hypoth" || e.path.startsWith("/work/hypoth/")))
    .map((e) => ({ path: e.path.split("/").slice(3) }));
}
