#!/usr/bin/env node
// No page repeats another (feature 013, SC-001, contracts/page-content.md). Needs a build.
//
//   node scripts/check-duplication.mjs
//
// Reads the built HTML of Home, Experience and every built company page, in each language, and
// fails when a paragraph or list item of 20 words or more appears on two of them. Cards
// (elements carrying data-card) are skipped: a card's result points at its study, it doesn't own
// the words, so the same study on Home and on Experience is not a repeat.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { loadTs } from "./lib/load-ts.mjs";

const ROOT = ".next/server/app";
if (!existsSync(ROOT)) {
  console.error("No build found. Run next build first.");
  process.exit(2);
}
const { workEntries } = await loadTs("src/content/work/index.ts");
const LOCALES = ["", "/fr", "/de", "/es", "/pt", "/it", "/ko"];
const MIN_WORDS = 20;

const companies = workEntries
  .filter((e) => e.kind === "company" && e.state !== "draft")
  .map((e) => e.path);
const PAGES = ["/", "/experience", ...companies];

/** The file a route is built to: "/" is index.html, "/fr" is fr.html. */
const fileOf = (route) => join(ROOT, `${route === "/" ? "/index" : route}.html`);

/** Drops every element that carries data-card, however deeply its own tags nest. */
function withoutCards(html) {
  let out = html;
  for (;;) {
    const open = out.search(/<(\w+)\b[^>]*\sdata-card(?:=""|\s|>)/);
    if (open === -1) return out;
    const tag = out.slice(open + 1).match(/^\w+/)[0];
    const re = new RegExp(`<${tag}\\b|</${tag}>`, "g");
    re.lastIndex = open + 1;
    let depth = 1;
    let end = out.length;
    for (let m = re.exec(out); m; m = re.exec(out)) {
      depth += m[0].startsWith("</") ? -1 : 1;
      if (depth === 0) {
        end = re.lastIndex;
        break;
      }
    }
    out = out.slice(0, open) + out.slice(end);
  }
}

const decode = (s) =>
  s
    .replace(/<!-- -->/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;| /g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** A page's own content: its <main>. Site chrome (header, configuration bar, footer) is on every
 *  page by design and is not what a reader means by a repeat. */
function mainOf(html) {
  const m = html.match(/<main\b[^>]*>([\s\S]*)<\/main>/);
  return m ? m[1] : "";
}

function blocksOf(html) {
  const body = withoutCards(mainOf(html).replace(/<script[\s\S]*?<\/script>/g, ""));
  return [...body.matchAll(/<(p|li)\b[^>]*>([\s\S]*?)<\/\1>/g)]
    .map((m) => decode(m[2]))
    .filter((t) => t.split(" ").length >= MIN_WORDS);
}

const failures = [];
let compared = 0;
for (const l of LOCALES) {
  const seen = new Map(); // text → route
  for (const page of PAGES) {
    const route = `${l}${page === "/" ? "" : page}` || "/";
    const file = fileOf(route);
    if (!existsSync(file)) {
      failures.push(`${route}: not built`);
      continue;
    }
    for (const text of new Set(blocksOf(readFileSync(file, "utf8")))) {
      compared++;
      const first = seen.get(text);
      if (first && first !== route) failures.push(`${first} and ${route} both say: "${text}"`);
      else seen.set(text, route);
    }
  }
}

if (failures.length > 0) {
  console.error(`${failures.join("\n")}\n\n${failures.length} repeats.`);
  process.exit(1);
}
console.log(
  `No repeats: ${compared} paragraphs of ${MIN_WORDS}+ words across ${PAGES.length} pages in ${LOCALES.length} languages.`,
);
