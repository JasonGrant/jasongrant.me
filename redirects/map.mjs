// Where every address on the retired domains goes (specs/011-work-section/contracts/redirects.md).
// This table is the source of truth. `node redirects/build.mjs` turns it into what is entered at
// Cloudflare, and `node scripts/check-redirects.mjs` asks the live domains whether they agree.

export const SITE = "https://jasongrant.me";

const STUDIES = [
  "the-honest-post-mortem",
  "culture-as-code",
  "ai-product-craft",
  "architecture-and-technology",
  "growth-engineering-experiments",
  "design-system-across-web-and-native",
];

/**
 * known: addresses that existed, with their targets. Each must answer in one step.
 * everything: where every path on the domain goes, when there is a single answer.
 * unknown: the prefix a path that never existed is moved under.
 */
export const domains = [
  {
    domain: "hypoth.ai",
    known: {
      "/": "/work/hypoth",
      "/about": "/work/hypoth",
      "/contact": "/",
      "/olllo": "/work/hypoth/olllo",
      ...Object.fromEntries(STUDIES.map((s) => [`/olllo/${s}`, `/work/hypoth/olllo/${s}`])),
      "/olllo/rss.xml": "/work/hypoth/olllo",
      "/wren": "/work/hypoth/wren",
      "/llms.txt": "/work/hypoth",
      "/llms-full.txt": "/work/hypoth",
      "/sitemap-index.xml": "/sitemap.xml",
      "/sitemap-0.xml": "/sitemap.xml",
      "/robots.txt": "/robots.txt",
    },
    /** Files for machines: the fallback rules let these fall through to the site's 404. */
    files: ["/llms.txt", "/llms-full.txt", "/sitemap-index.xml", "/sitemap-0.xml", "/robots.txt"],
    unknown: "/work/hypoth",
  },
  {
    domain: "wrenpod.com",
    everything: "/work/hypoth/wren",
    known: Object.fromEntries(
      [
        "/",
        "/privacy",
        "/terms",
        "/support",
        "/delete-account",
        "/unsubscribe",
        "/pricing",
        "/docs",
        "/docs/queue",
      ].map((p) => [p, "/work/hypoth/wren"]),
    ),
  },
  {
    domain: "getolllo.com",
    everything: "/work/hypoth/olllo",
    known: { "/": "/work/hypoth/olllo" },
  },
];

/** A path in both its forms. The root and a file have one. */
export const slashForms = (path) =>
  path === "/" || /\.\w+$/.test(path) ? [path] : [path, `${path}/`];

/** A target's absolute address: no trailing slash, so the site adds no hop of its own. */
export const target = (path) => (path === "/" ? `${SITE}/` : `${SITE}${path}`);
