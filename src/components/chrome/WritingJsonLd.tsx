import { site } from "@/content/site";
import { writing } from "@/content/writing";
import type { LocaleCode } from "@/i18n/locales";
import { getMessages } from "@/i18n/t";

const PERSON_ID = `${site.baseURL}/#person`;

// ItemList of every published article, in publish-date-descending order
// (matches the visible Archive on the page). Each entry is a full Article
// with author back-reference and Substack canonical URL. No descriptions: the page shows them, and
// everything here is sent twice, once as HTML and once as React's data.
const allArticles = (locale: LocaleCode) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: getMessages(locale).writingPage.allPosts,
  itemListOrder: "https://schema.org/ItemListOrderDescending",
  numberOfItems: writing.length,
  itemListElement: [...writing]
    .sort((a, b) => b.isoDate.localeCompare(a.isoDate))
    .map((w, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Article",
        headline: w.title,
        url: w.href,
        datePublished: w.isoDate,
        author: { "@id": PERSON_ID },
        mainEntityOfPage: w.href,
      },
    })),
});

function jsonLdString(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}

export function WritingJsonLd({ locale }: { locale: LocaleCode }) {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: required to emit raw JSON-LD without React escaping
      dangerouslySetInnerHTML={{ __html: jsonLdString(allArticles(locale)) }}
    />
  );
}
