import { site } from "@/content/site";
import type { WorkEntry } from "@/content/work/types";
import { type LocaleCode, getLocale } from "@/i18n/locales";
import { absoluteUrl } from "@/i18n/paths";
import { entryText, entryTitle, parentsOf } from "@/lib/work";

const PERSON_ID = `${site.baseURL}/#person`;
const WEBSITE_ID = `${site.baseURL}/#website`;

function breadcrumb(entry: WorkEntry, locale: LocaleCode) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [...parentsOf(entry), entry].map((e, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: entryTitle(e.id, locale),
      item: absoluteUrl(locale, e.path),
    })),
  };
}

function article(entry: WorkEntry, locale: LocaleCode) {
  const url = absoluteUrl(locale, entry.path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: entryTitle(entry.id, locale),
    description: entryText(entry.id, locale)?.result,
    datePublished: entry.published,
    author: { "@id": PERSON_ID },
    inLanguage: getLocale(locale).ogLocale.replace("_", "-"),
    isPartOf: { "@id": WEBSITE_ID },
    mainEntityOfPage: url,
  };
}

/** Structured data for a page below /work (contracts/routes.md). */
export function WorkJsonLd({ entry, locale }: { entry: WorkEntry; locale: LocaleCode }) {
  const items = [breadcrumb(entry, locale), ...(entry.published ? [article(entry, locale)] : [])];
  return items.map((item) => (
    <script
      key={item["@type"]}
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: required to emit raw JSON-LD without React escaping
      dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, "\\u003c") }}
    />
  ));
}
