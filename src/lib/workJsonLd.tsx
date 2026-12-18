import { site } from "@/content/site";
import type { WorkEntry } from "@/content/work/types";
import { type LocaleCode, getLocale } from "@/i18n/locales";
import { absoluteUrl } from "@/i18n/paths";
import { getMessages } from "@/i18n/t";
import { entryText, entryTitle, isBuilt, parentsOf } from "@/lib/work";

const PERSON_ID = `${site.baseURL}/#person`;
const WEBSITE_ID = `${site.baseURL}/#website`;

function breadcrumb(entry: WorkEntry, locale: LocaleCode) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    // Experience first, then the built parents: the same steps as the visible trail.
    itemListElement: [
      { name: getMessages(locale).chrome.palette.items.experience, path: "/experience" },
      ...[...parentsOf(entry).filter(isBuilt), entry].map((e) => ({
        name: entryTitle(e.id, locale),
        path: e.path,
      })),
    ].map(({ name, path }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absoluteUrl(locale, path),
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
