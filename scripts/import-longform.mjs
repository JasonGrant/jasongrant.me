#!/usr/bin/env node
// One-time import of a long-form study from Markdown into typed content (feature 011, research
// R2). Nothing parses Markdown when the site builds or runs.
//
//   node scripts/import-longform.mjs content-source/olllo/<slug>.md --id olllo/<slug>
//   node scripts/import-longform.mjs --all          # the six Olllo studies
//
// Writes three things:
//   src/content/work/hypoth/<product>/<slug>.ts     structure: blocks, figure sizes, link targets
//   src/i18n/messages/en/work-<product>-<slug>.ts   English text, keyed by block id
//   public/work/hypoth/<product>/<slug>/*.webp      figures, converted from the source images
//
// The text is unchanged except for what spec FR-010 allows. Corrections come from
// corrections.json beside the source; the short alternative for each figure comes from
// alts.json (a missing one is proposed from the first sentence and reported). Running it again
// gives the same output, so edit those two files and not the generated modules.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { marked } from "marked";
import sharp from "sharp";

const DEAD_DOMAINS = /^https?:\/\/(www\.)?(hypoth\.ai|wrenpod\.com|getolllo\.com|olllo\.ai)/;

const args = process.argv.slice(2);
const jobs = args.includes("--all")
  ? [
      ["content-source/olllo", "olllo/"],
      ["content-source/klaviyo", ""],
      ["content-source/hi-marley", ""],
    ].flatMap(([dir, prefix]) =>
      readdirSync(dir)
        .filter((f) => f.endsWith(".md"))
        .map((f) => ({ file: join(dir, f), id: `${prefix}${basename(f, ".md")}` })),
    )
  : [{ file: args[0], id: args[args.indexOf("--id") + 1] }];

if (!jobs[0]?.file || !jobs[0].id) {
  console.error(
    "Usage: import-longform.mjs <source.md> --id <product>/<slug> | --id <slug> | --all",
  );
  process.exit(2);
}

const camel = (s) => s.replace(/-(\w)/g, (_, c) => c.toUpperCase());
const readJson = (p, fallback) => (existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : fallback);

async function importStudy({ file, id }) {
  // A study inside a product has "olllo/slug". An employer brief has its slug alone.
  const brief = !id.includes("/");
  const [product, slug] = brief ? [null, id] : id.split("/");
  const dir = dirname(file);
  const notes = [];
  let source = readFileSync(file, "utf8");

  const placeholder = source.match(/\[(JASON|FIGURE):[^\]]*/);
  if (placeholder) throw new Error(`${file}: placeholder left in the draft: ${placeholder[0]}`);

  for (const c of readJson(join(dir, "corrections.json"), [])) {
    if (c.study !== slug) continue;
    const count = source.split(c.from).length - 1;
    if (count !== 1) throw new Error(`${file}: correction ${c.id} matches ${count} times`);
    source = source.replace(c.from, c.to);
  }

  const alts = readJson(join(dir, "alts.json"), {});
  const body = source.replace(/^---\n[\s\S]*?\n---\n/, "");
  const links = {};
  const blocks = [];
  const text = {};
  const counts = {};
  const usedIds = new Set();
  const nextId = (kind) => {
    counts[kind] = (counts[kind] ?? 0) + 1;
    return `${kind}-${counts[kind]}`;
  };
  const add = (block, value) => {
    if (usedIds.has(block.id)) throw new Error(`${file}: duplicate block id ${block.id}`);
    usedIds.add(block.id);
    blocks.push(block);
    if (value !== undefined) text[block.id] = value;
  };

  const plain = (tokens) =>
    tokens.map((t) => (t.tokens ? plain(t.tokens) : t.type === "br" ? " " : t.text)).join("");
  const wrap = (tag, t) => {
    if (t.tokens?.some((c) => c.type !== "text" && c.type !== "escape")) {
      notes.push(`flattened nesting: ${t.raw.slice(0, 70)}`);
    }
    return `<${tag}>${t.tokens ? plain(t.tokens) : t.text}</${tag}>`;
  };
  // Inline tokens to a rich string: <em>, <strong>, <code> and <a1>…<an> (src/i18n/rich.tsx).
  const inline = (tokens) =>
    tokens
      .map((t) => {
        switch (t.type) {
          case "text":
          case "escape":
            return t.tokens ? inline(t.tokens) : t.text;
          case "br":
            return " ";
          case "strong":
            return wrap("strong", t);
          case "em":
            return wrap("em", t);
          case "codespan":
            return `<code>${t.text}</code>`;
          case "link": {
            if (DEAD_DOMAINS.test(t.href)) {
              notes.push(`unlinked: ${t.href}`);
              return plain(t.tokens);
            }
            const moved = t.href.match(/^\/olllo(\/[\w-]+)?(#[\w-]+)?$/);
            const href = moved ? `/work/hypoth/olllo${moved[1] ?? ""}` : t.href;
            if (!moved && !/^https:\/\//.test(href)) throw new Error(`${file}: link ${href}`);
            const tag = `a${Object.keys(links).length + 1}`;
            links[tag] = href;
            return wrap(tag, t);
          }
          default:
            throw new Error(`${file}: inline ${t.type} is not handled: ${t.raw.slice(0, 60)}`);
        }
      })
      .join("")
      .replace(/\s*\n\s*/g, " ")
      .trim();

  async function figure(image, rest) {
    const name = basename(image.href).replace(/\.\w+$/, "");
    const from = join(dir, "images", slug, basename(image.href));
    const to = `public/work/hypoth/${product}/${slug}/${name}.webp`;
    mkdirSync(dirname(to), { recursive: true });
    const { width, height } = await sharp(from).webp({ quality: 88 }).toFile(to);
    const description = image.text.trim();
    let alt = alts[`${slug}/${name}`];
    if (!alt) {
      alt = description.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? description;
      notes.push(`alt proposed for ${slug}/${name}: ${alt}`);
    }
    // An italic line straight after an image is its caption.
    const solid = rest.filter((t) => t.raw.trim() !== "");
    const isCaption = solid.length === 1 && solid[0].type === "em";
    const block = {
      kind: "figure",
      id: nextId("figure"),
      src: to.replace(/^public/, ""),
      width,
      height,
    };
    add(block, {
      alt,
      description,
      ...(isCaption ? { caption: inline(solid[0].tokens) } : {}),
    });
    return isCaption ? [] : rest;
  }

  const addParagraph = (tokens) => {
    const value = inline(tokens);
    if (value) add({ kind: "paragraph", id: nextId("p") }, value);
  };

  async function paragraph(tokens) {
    let rest = tokens;
    while (rest.some((t) => t.type === "image")) {
      const at = rest.findIndex((t) => t.type === "image");
      const before = rest.slice(0, at);
      addParagraph(before);
      const after = rest.slice(at + 1);
      const nextImage = after.findIndex((t) => t.type === "image");
      const own = nextImage === -1 ? after : after.slice(0, nextImage);
      const left = await figure(rest[at], own);
      rest = [...left, ...(nextImage === -1 ? [] : after.slice(nextImage))];
    }
    addParagraph(rest);
  }

  let lastHeading = "";
  for (const t of marked.lexer(body)) {
    switch (t.type) {
      case "space":
      case "hr": // Only ever sits before a heading, whose margin does the same job.
        break;
      case "heading": {
        const value = inline(t.tokens);
        lastHeading = plain(t.tokens);
        const slugged = lastHeading
          .toLowerCase()
          .replace(/['’`]/g, "")
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");
        add({ kind: "heading", id: slugged, level: t.depth }, value);
        break;
      }
      case "paragraph": {
        // "[DEMO: name]" on its own line places a demonstration. Briefs show recreated screens.
        const demo = t.raw.trim().match(/^\[DEMO: ([\w-]+)\]$/)?.[1];
        if (demo) add({ kind: "demo", id: nextId("demo"), demo, recreated: true });
        else await paragraph(t.tokens);
        break;
      }
      case "list":
        add(
          { kind: "list", id: nextId("list"), ordered: t.ordered },
          t.items.map((item) => inline(item.tokens)),
        );
        break;
      case "blockquote": {
        // A quote holds either paragraphs or one list; anything else stops the import.
        const inner = t.tokens.filter((b) => b.type !== "space");
        const isList = inner.length === 1 && inner[0].type === "list";
        if (!isList && inner.some((b) => b.type !== "paragraph")) {
          throw new Error(`${file}: quote content is not handled: ${t.raw.slice(0, 60)}`);
        }
        const parts = isList ? inner[0].items : inner;
        add(
          { kind: "quote", id: nextId("quote"), ...(isList ? { list: true } : {}) },
          parts.map((b) => inline(b.tokens)),
        );
        break;
      }
      case "code":
        add({ kind: "code", id: nextId("code"), lang: t.lang || "text", text: t.text });
        break;
      case "table":
        add(
          { kind: "table", id: nextId("table") },
          {
            caption: lastHeading,
            header: t.header.map((c) => inline(c.tokens)),
            rows: t.rows.map((r) => r.map((c) => inline(c.tokens))),
          },
        );
        break;
      default:
        throw new Error(`${file}: block ${t.type} is not handled`);
    }
  }

  // A table is named by the heading above it. Two under one heading also take their first
  // column's name, so no two on a page sound the same to a screen reader.
  const tables = blocks.filter((b) => b.kind === "table").map((b) => text[b.id]);
  const shared = tables.filter((a) => tables.some((b) => b !== a && b.caption === a.caption));
  for (const t of shared) t.caption = `${t.caption}: ${t.header[0]}`;

  const stamp = `// Generated by scripts/import-longform.mjs from ${file}. Edit the source, its corrections.json
// or its alts.json, and import again.`;
  const name = camel(slug);
  const structurePath = brief
    ? `src/content/work/${slug}.ts`
    : `src/content/work/hypoth/${product}/${slug}.ts`;
  const textPath = `src/i18n/messages/en/work-${brief ? "" : `${product}-`}${slug}.ts`;
  mkdirSync(dirname(structurePath), { recursive: true });
  writeFileSync(
    structurePath,
    `${stamp}\nimport type { Longform } from "@/content/work/types";\n\nexport const ${name}: Longform = ${JSON.stringify({ id, blocks, links }, null, 2)};\n`,
  );
  writeFileSync(textPath, `${stamp}\nexport const ${name} = ${JSON.stringify(text, null, 2)};\n`);
  const headings = blocks.filter((b) => b.kind === "heading").length;
  console.log(
    `${id}: ${headings} headings, ${JSON.stringify(counts)}, ${Object.keys(links).length} links`,
  );
  for (const n of notes) console.log(`  ${n}`);
  execFileSync("npx", ["@biomejs/biome", "format", "--write", structurePath, textPath], {
    stdio: "ignore",
  });
}

for (const job of jobs) await importStudy(job);
