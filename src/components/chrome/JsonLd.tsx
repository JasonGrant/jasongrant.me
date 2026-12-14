import { site } from "@/content/site";
import type { LocaleCode } from "@/i18n/locales";
import { getLocale } from "@/i18n/locales";
import { getMessages } from "@/i18n/t";

const PERSON_ID = `${site.baseURL}/#person`;
const WEBSITE_ID = `${site.baseURL}/#website`;

const person = (locale: LocaleCode) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: site.authorName,
  url: site.baseURL,
  image: `${site.baseURL}/jason.jpeg`,
  email: `mailto:${site.email}`,
  jobTitle: getMessages(locale).site.jobTitle,
  description: getMessages(locale).site.bio,
  worksFor: {
    "@type": "Organization",
    name: site.org.himarley.name,
    url: site.org.himarley.url,
  },
  alumniOf: [
    { "@type": "Organization", name: site.org.klaviyo.name, url: site.org.klaviyo.url },
    { "@type": "Organization", name: site.org.vertex.name, url: site.org.vertex.url },
  ],
  knowsAbout: [...getMessages(locale).site.expertise],
  sameAs: [site.socials.linkedin, site.socials.github, site.socials.bluesky, site.socials.substack],
});

// The studio Jason founded and closed. Its page is here, so nothing points at a retired domain.
const studio = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.org.hypoth.url}#organization`,
  name: site.org.hypoth.name,
  url: site.org.hypoth.url,
  founder: { "@id": PERSON_ID },
  foundingDate: "2025-06",
  dissolutionDate: "2026-12",
};

const website = (locale: LocaleCode) => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: site.baseURL,
  name: site.title,
  author: { "@id": PERSON_ID },
  inLanguage: getLocale(locale).ogLocale.replace("_", "-"),
});

function jsonLdString(obj: unknown): string {
  // Stringify and escape "</" to prevent script-tag breakout inside a <script> body.
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}

export function JsonLd({ locale }: { locale: LocaleCode }) {
  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: required to emit raw JSON-LD without React escaping
        dangerouslySetInnerHTML={{ __html: jsonLdString(person(locale)) }}
      />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: required to emit raw JSON-LD without React escaping
        dangerouslySetInnerHTML={{ __html: jsonLdString(website(locale)) }}
      />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: required to emit raw JSON-LD without React escaping
        dangerouslySetInnerHTML={{ __html: jsonLdString(studio) }}
      />
    </>
  );
}
