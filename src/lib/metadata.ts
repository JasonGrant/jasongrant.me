import { site } from "@/content/site";
import { LOCALES, type LocaleCode, getLocale } from "@/i18n/locales";
import { absoluteUrl, localizedPath } from "@/i18n/paths";
import { getMessages } from "@/i18n/t";
import type { Metadata } from "next";

export type ListedPage = "home" | "experience" | "writing" | "colophon";

const ROUTE: Record<ListedPage, string> = {
  home: "/",
  experience: "/experience",
  writing: "/writing",
  colophon: "/colophon",
};

/** The head defaults for a language's root layout (title template, icons, base URL). */
export function baseMetadata(locale: LocaleCode): Metadata {
  const m = getMessages(locale);
  const lo = getLocale(locale);
  const title = m.meta.home.title;
  return {
    metadataBase: new URL(site.baseURL),
    title: { default: title, template: `%s — ${site.title}` },
    description: m.meta.home.description,
    authors: [{ name: site.authorName, url: site.baseURL }],
    openGraph: {
      title,
      description: m.meta.home.ogDescription,
      url: absoluteUrl(locale, "/"),
      siteName: site.title,
      images: [{ url: "/api/og?page=home", width: 1200, height: 630 }],
      locale: lo.ogLocale,
      alternateLocale: LOCALES.filter((l) => l.code !== locale).map((l) => l.ogLocale),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: m.meta.home.twitterDescription,
      images: ["/api/og?page=home"],
    },
    robots: { index: true, follow: true },
    icons: {
      icon: [{ url: "/icon.jpg", type: "image/jpeg", sizes: "128x128" }],
      apple: [{ url: "/icon.jpg", type: "image/jpeg", sizes: "128x128" }],
    },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
      other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION ?? "" },
    },
  };
}

/** Self canonical plus the seven `hreflang` alternates and `x-default` (English). */
export function languageAlternates(path: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of LOCALES) out[l.code] = localizedPath(l.code, path);
  out["x-default"] = localizedPath("en", path);
  return out;
}

/** Metadata for one listed page in one language. */
export function pageMetadata(locale: LocaleCode, page: ListedPage): Metadata {
  const m = getMessages(locale).meta;
  const route = ROUTE[page];
  const alternates: NonNullable<Metadata["alternates"]> = {
    canonical: localizedPath(locale, route),
    languages: languageAlternates(route),
  };
  if (page === "writing") {
    alternates.types = {
      "application/rss+xml": [
        { url: `${site.socials.substack}/feed`, title: site.newsletter.name },
      ],
    };
  }
  if (page === "home") return { alternates };
  const p = m[page];
  return {
    title: p.title,
    description: p.description,
    alternates,
    openGraph: {
      title: p.ogTitle,
      description: p.ogDescription,
      url: localizedPath(locale, route),
      images: [{ url: `/api/og?page=${page}`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: p.ogTitle,
      description: p.ogDescription,
      images: [`/api/og?page=${page}`],
    },
  };
}
