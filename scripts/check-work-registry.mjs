#!/usr/bin/env node
// The built site agrees with the work registry (feature 011, data-model.md). Needs a build.
//
//   node scripts/check-work-registry.mjs
//
// - A draft is not built in any language.
// - An unlisted page is noindex, out of the sitemap, and linked from no page that is indexable.
// - A released page is indexable, in the sitemap, and linked from its parent page (a company
//   page, the studio or a product), in every language. A released company page or the studio is
//   linked from /experience (feature 013).
// - Nothing links to /work itself, which redirects to Experience, or to a /work address nothing
//   answers.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { loadTs } from "./lib/load-ts.mjs";

const ROOT = ".next/server/app";
if (!existsSync(ROOT)) {
  console.error("No build found. Run next build first.");
  process.exit(2);
}
const { workEntries } = await loadTs("src/content/work/index.ts");
const LOCALES = ["", "/fr", "/de", "/es", "/pt", "/it", "/ko"];
const failures = [];

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (name.endsWith(".html")) out.push(p);
  }
  return out;
}
const pages = new Map(
  walk(ROOT).map((f) => {
    const route = `/${f.slice(ROOT.length + 1).replace(/\.html$/, "")}`;
    return [route === "/index" ? "/" : route, readFileSync(f, "utf8")];
  }),
);

const strip = (path) => path.replace(/^\/(fr|de|es|pt|it|ko)(?=\/|$)/, "") || "/";
const byPath = new Map(workEntries.map((e) => [e.path, e]));
const isNoindex = (html) => /<meta name="robots" content="[^"]*noindex/.test(html);
const linksOf = (html) =>
  [...html.matchAll(/<a\b[^>]*\shref="([^"#?]+)/g)]
    .map((m) => m[1].replace(/^https:\/\/jasongrant\.me(?=\/|$)/, ""))
    .filter((h) => h.startsWith("/"));
const sitemap = readFileSync(join(ROOT, "sitemap.xml.body"), "utf8");
const inSitemap = (path) => sitemap.includes(`<loc>https://jasongrant.me${path}</loc>`);

for (const e of workEntries) {
  const locales = e.kind === "reference" ? [""] : LOCALES;
  for (const l of locales) {
    const path = `${l}${e.path}`;
    const html = pages.get(path);
    if (e.state === "draft") {
      if (html) failures.push(`${path}: a draft is built`);
      if (inSitemap(path)) failures.push(`${path}: a draft is in the sitemap`);
      continue;
    }
    if (!html) {
      failures.push(`${path}: not built`);
      continue;
    }
    const released = e.state === "released";
    if (isNoindex(html) === released) failures.push(`${path}: robots do not match "${e.state}"`);
    if (inSitemap(path) !== released) failures.push(`${path}: sitemap does not match "${e.state}"`);
    if (released) {
      const parent = workEntries.find((p) => p.id === e.parent);
      const from = parent ? parent.path : "/experience";
      const page = pages.get(`${l}${from}`);
      if (!page || !linksOf(page).includes(path))
        failures.push(`${path}: not linked from ${l}${from}`);
    }
  }
}

// Links, from every page. A page that is itself kept out of search may link to another such
// page (a held-back study to its parent); nothing indexable may.
let links = 0;
for (const [route, html] of pages) {
  for (const href of linksOf(html)) {
    if (strip(href) === "/work") {
      failures.push(`${route}: links to /work, which only redirects`);
      continue;
    }
    const entry = byPath.get(strip(href));
    if (!entry) {
      // A figure's full-size file, or an address nothing answers.
      const isFile = /\.\w+$/.test(href);
      if (isFile ? !existsSync(`public${href}`) : strip(href).startsWith("/work")) {
        failures.push(`${route}: links to unknown ${href}`);
      }
      continue;
    }
    links++;
    if (entry.state === "draft" || (entry.state === "unlisted" && !isNoindex(html))) {
      failures.push(`${route}: links to ${entry.state} ${href}`);
    }
  }
}

if (failures.length > 0) {
  console.error(`${[...new Set(failures)].join("\n")}\n\n${failures.length} problems.`);
  process.exit(1);
}
const count = (s) => workEntries.filter((e) => e.state === s).length;
console.log(
  `Work registry: ${count("released")} released, ${count("unlisted")} unlisted, ${count("draft")} draft. ${pages.size} pages and ${links} links agree.`,
);
