// Links inside a deck's slides (feature 012, US4, FR-019–FR-020). Shared with
// scripts/check-decks.mjs, which imports this file directly, so it has no imports.
//
// Runs at serve time on markup the publisher already sanitized, where every link is an
// `<a href="…">` with a double-quoted https or site-relative address and no other attributes
// (scripts/lib/deck-convert.mjs). A link to a page of jasongrant.me becomes site-relative, so it
// stays on the deployment it was opened from, gains the deck as its source and the company as its
// campaign, and opens in a new tab, so the reader keeps their place in the deck (Jason,
// 2026-12-21). A link to any other site is left untagged and opens in a new tab too.

const SITE_HOSTS = new Set(["jasongrant.me", "www.jasongrant.me"]);
const LINK = /<a\b([^>]*)>/gi;
const HREF = /\shref="([^"]*)"/i;

const unescapeAttr = (s: string) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, "&");
const escapeAttr = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The site-relative, tagged address for a link to jasongrant.me, or null for any other link. */
export function siteHref(href: string, company: string): string | null {
  let url: URL;
  if (href.startsWith("/") && !href.startsWith("//")) {
    url = new URL(href, "https://jasongrant.me");
  } else {
    try {
      url = new URL(href);
    } catch {
      return null;
    }
    if (url.protocol !== "https:" || !SITE_HOSTS.has(url.hostname)) return null;
  }
  url.searchParams.set("utm_source", "deck");
  url.searchParams.set("utm_campaign", company);
  return `${url.pathname}${url.search}${url.hash}`;
}

/** Tags a slide's links to the site and sends links to other sites to a new tab. */
export function tagSiteLinks(html: string, company: string): string {
  return html.replace(LINK, (tag, attrs: string) => {
    const m = HREF.exec(attrs);
    if (!m) return tag;
    const raw = unescapeAttr(m[1]);
    if (raw.startsWith("#")) return tag;
    // The publisher allows no target, rel or data- attribute on a link, so none is there to clash.
    const rest = attrs.replace(HREF, "");
    const site = siteHref(raw, company);
    if (site !== null) {
      return `<a href="${escapeAttr(site)}" data-deck-exit="" target="_blank" rel="noopener"${rest}>`;
    }
    if (/^https:\/\//i.test(raw)) {
      return `<a href="${escapeAttr(raw)}" target="_blank" rel="noopener noreferrer"${rest}>`;
    }
    return tag;
  });
}
