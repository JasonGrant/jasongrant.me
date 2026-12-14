#!/usr/bin/env node
// Two checks for the Work section's long-form content (feature 011).
//
//   node scripts/check-longform.mjs            # (a) only: the text, no build needed
//   node scripts/check-longform.mjs --build    # (a) and (b): also the built HTML in .next
//
// (a) Each moved study says exactly what its source said. The words are taken from the Markdown
//     here by plain text rules, not by the importer's parser, so an importer bug shows up. The
//     only differences allowed are those in spec FR-010.
// (b) The build contains nothing that contracts/work-content.md bars.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { basename, join } from "node:path";
import { loadTs } from "./lib/load-ts.mjs";

const failures = [];
const fail = (m) => failures.push(m);

const { workEntries } = await loadTs("src/content/work/index.ts");
const { workSection } = await loadTs("src/i18n/messages/en/work.ts");
const SOURCE = "content-source/olllo";
const corrections = JSON.parse(readFileSync(join(SOURCE, "corrections.json"), "utf8"));
const camel = (s) => s.replace(/-(\w)/g, (_, c) => c.toUpperCase());
const words = (s) => s.split(/\s+/).filter(Boolean);

/** The source's words in reading order, with its image descriptions taken out to one side. */
function fromMarkdown(markdown) {
  const code = [];
  const images = [];
  const body = markdown
    .replace(/^---\n[\s\S]*?\n---\n/, "")
    .replace(/^\[DEMO: [\w-]+\]$/gm, " ")
    .replace(/^```\w*\n([\s\S]*?)\n```$/gm, (_, c) => ` CODE${code.push(c) - 1} `)
    .replace(/!\[([\s\S]*?)\]\(([^)]*)\)/g, (_, alt, src) => {
      images.push({ alt: alt.trim(), src: basename(src).replace(/\.\w+$/, "") });
      return " ";
    })
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^\|[\s:|-]+\|$/gm, " ") // table rule
    .replace(/^\||\|$/gm, " ")
    .replace(/ \| /g, " ")
    .replace(/^---$/gm, " ")
    .replace(/^#{1,6} /gm, "")
    .replace(/^> ?/gm, "")
    .replace(/^\s*(?:[-*]|\d+\.) /gm, "")
    .replace(/\*\*([\s\S]+?)\*\*/g, "$1")
    .replace(/(?<![\w*])\*([^*\n]+)\*(?![\w*])/g, "$1")
    .replace(/(?<!\w)_([^_]+?)_(?!\w)/g, "$1")
    .replace(/`([^`\n]+)`/g, "$1");
  return { words: words(body.replace(/CODE(\d+)/g, (_, n) => code[Number(n)])), images };
}

/** The same words from the committed modules. */
function fromModules(study, text) {
  const strip = (s) => s.replace(/<([\w-]+)>([\s\S]*?)<\/\1>/g, "$2");
  const out = [];
  const images = [];
  for (const b of study.blocks) {
    const t = text[b.id];
    if (b.kind === "demo") continue;
    if (b.kind === "code") out.push(b.text);
    else if (t === undefined) fail(`${study.id}: block ${b.id} has no text`);
    else if (b.kind === "figure") {
      images.push({ alt: t.description, src: basename(b.src, ".webp"), short: t.alt });
      if (t.caption) out.push(strip(t.caption));
    } else if (b.kind === "table") {
      out.push(...t.header.map(strip), ...t.rows.flat().map(strip));
    } else out.push(...[t].flat().map(strip));
  }
  return { words: words(out.join(" ")), images };
}

const moved = workEntries.filter((e) => e.firstPublishedOn);
// A brief is checked as soon as it is built: its approved text is in content-source too.
const briefs = workEntries.filter((e) => e.kind === "brief" && e.state !== "draft");
for (const entry of [...moved, ...briefs]) {
  const brief = entry.kind === "brief";
  const [product, slug] = brief ? [null, entry.id] : entry.id.split("/");
  const dir = brief ? `content-source/${entry.group}` : SOURCE;
  let source = readFileSync(join(dir, `${slug}.md`), "utf8");
  for (const c of corrections.filter((x) => x.study === slug)) {
    if (source.split(c.from).length !== 2) fail(`${entry.id}: correction ${c.id} does not apply`);
    source = source.replace(c.from, c.to);
  }
  const at0 = brief ? slug : `hypoth/${product}/${slug}`;
  const name = brief ? slug : `${product}-${slug}`;
  const study = (await loadTs(`src/content/work/${at0}.ts`))[camel(slug)];
  const text = (await loadTs(`src/i18n/messages/en/work-${name}.ts`))[camel(slug)];
  const want = fromMarkdown(source);
  const got = fromModules(study, text);

  const at = want.words.findIndex((w, i) => w !== got.words[i]);
  if (at > -1 || want.words.length !== got.words.length) {
    const i = at > -1 ? at : want.words.length;
    fail(
      `${entry.id}: text differs at word ${i}\n    source: …${want.words.slice(Math.max(0, i - 5), i + 8).join(" ")}\n    site:   …${got.words.slice(Math.max(0, i - 5), i + 8).join(" ")}`,
    );
  }
  if (want.images.length !== got.images.length) fail(`${entry.id}: figure count differs`);
  want.images.forEach((img, i) => {
    const g = got.images[i];
    if (!g || g.src !== img.src || g.alt !== img.alt) fail(`${entry.id}: figure ${i + 1} differs`);
    else if (!g.short || g.short.length > 140)
      fail(`${entry.id}: figure ${i + 1} needs a short alt`);
    if (!existsSync(`public${entry.path}/${img.src}.webp`))
      fail(`${entry.id}: no image ${img.src}`);
  });

  // The title and opening line come from the source's front matter.
  const front = (k) => source.match(new RegExp(`^${k}: "(.*)"$`, "m"))?.[1];
  const head = workSection.entries[entry.id];
  if (head.title !== front("title")) fail(`${entry.id}: title differs from the source`);
  const opening = brief ? ["result", "why", "part"] : ["thesis"];
  for (const k of opening) {
    if (head[k === "thesis" ? "result" : k] !== front(k)) {
      fail(`${entry.id}: the opening (${k}) differs from the source`);
    }
  }
  if (!brief && entry.published !== front("publishedAt")) {
    fail(`${entry.id}: date differs from the source`);
  }
  console.log(`${entry.id}: ${want.words.length} words, ${want.images.length} figures`);
}

if (process.argv.includes("--build")) checkBuild();

function htmlFiles(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) htmlFiles(p, out);
    else if (name.endsWith(".html")) out.push(p);
  }
  return out;
}

function checkBuild() {
  const root = ".next/server/app";
  if (!existsSync(root)) throw new Error("No build found. Run next build first.");
  const LOCALE = /^\/(fr|de|es|pt|it|ko)(?=\/|$)/;
  const movedPaths = new Set(moved.map((e) => e.path));
  const productPaths = new Set(
    workEntries.filter((e) => e.kind === "studio" || e.kind === "product").map((e) => e.path),
  );
  const PHRASES =
    /join the waitlist|get early access|\bsign up\b|coming soon|\b(is|now) in beta|in private beta|\bis live\b|[$€£]\s?\d/i;
  const DEAD = /https?:\/\/(?:www\.)?(?:hypoth\.ai|wrenpod\.com|getolllo\.com|olllo\.ai)/i;
  const textOf = (html) =>
    html
      .replace(/<(script|style|template)\b[\s\S]*?<\/\1>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&#x27;|&rsquo;/g, "'")
      .replace(/\s+/g, " ");
  let pages = 0;
  for (const file of htmlFiles(root)) {
    const route = `/${file.slice(root.length + 1).replace(/\.html$/, "")}`.replace(
      /^\/index$/,
      "/",
    );
    if (/^\/_|\/deck\//.test(route)) continue;
    pages++;
    const path = route.replace(LOCALE, "") || "/";
    const html = readFileSync(file, "utf8");
    const main = html.match(/<main\b[\s\S]*<\/main>/i)?.[0] ?? "";
    const isMoved = movedPaths.has(path);
    if (/[\w.+-]+@(?:hypoth\.ai|wrenpod\.com)/i.test(html)) fail(`${route}: shows an old address`);
    if (/\[(?:JASON|FIGURE):|\[you\]/.test(html)) fail(`${route}: has a placeholder`);
    if (DEAD.test(html)) fail(`${route}: links to ${html.match(DEAD)[0]}`);
    if (path.startsWith("/work/hypoth")) {
      if (/<form\b|<input\b|type="submit"/i.test(main)) fail(`${route}: has a form`);
    }
    if (productPaths.has(path)) {
      const hit = textOf(main).match(PHRASES);
      if (hit) fail(`${route}: says "${hit[0]}"`);
    }
    if (!isMoved) {
      const t = textOf(main);
      const hit =
        t.match(/\b\d[\d,]*\+?\s+(?:commits?|pull requests?|lines of code)\b/i) ??
        t.match(/\b(?:conforms?|conformance|compliant) (?:to|with) WCAG/i);
      if (hit) fail(`${route}: says "${hit[0]}"`);
    }
  }
  console.log(`${pages} built pages checked.`);
}

if (failures.length > 0) {
  console.error(`\n${failures.join("\n")}\n\n${failures.length} problems.`);
  process.exit(1);
}
console.log("Long-form content matches its sources.");
