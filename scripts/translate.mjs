#!/usr/bin/env node
// Dev-time translation of the message catalog (feature 010, spec FR-014, research R2).
// Run it after English changes; commit the regenerated catalogs. It is not part of the build.
//
//   ANTHROPIC_API_KEY=… TRANSLATE_MODEL=<model id> node scripts/translate.mjs [--locale fr] [--file pages.ts]
//   node scripts/translate.mjs --audit        # list strings that are identical to English
//
// For each locale and each file in src/i18n/messages/en/ it sends the English file and the
// locale's current file (if any) to the model and writes the result to
// src/i18n/messages/<locale>/. `tsc` then checks that every key is present (each locale file
// ends `satisfies` the English type). Review the output: the catalogs are machine-translated,
// and the site says so (FR-018).
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = "src/i18n/messages";
const LOCALES = {
  fr: "French (France); address the reader as vous",
  de: "German (Germany); address the reader as Sie; keep labels compact, words run long",
  es: "Spanish (neutral, understandable across Latin America); address the reader as tú",
  pt: "Brazilian Portuguese (pt-BR); address the reader as você; keep labels compact",
  it: "Italian (Italy); polite-neutral register",
  ko: "Korean (South Korea); polite formal style (합쇼체); the page uses word-break: keep-all",
};

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  return i > -1 ? args[i + 1] : null;
};

const files = readdirSync(join(ROOT, "en")).filter((f) => f.endsWith(".ts") && f !== "index.ts");

if (args.includes("--audit")) {
  // Strings in a locale that are word-for-word English are probably untranslated. Product names,
  // short symbols and the few words that are the same in a language are expected; read the list.
  const strings = (text) =>
    [...text.matchAll(/(["`])((?:\\.|(?!\1).)*?[A-Za-z]{4,}(?:\\.|(?!\1).)*?)\1/g)].map(
      (m) => m[2],
    );
  let count = 0;
  for (const code of Object.keys(LOCALES)) {
    for (const f of files) {
      const target = join(ROOT, code, f);
      if (!existsSync(target)) continue;
      const en = new Set(strings(readFileSync(join(ROOT, "en", f), "utf8")));
      const same = strings(readFileSync(target, "utf8")).filter((s) => en.has(s) && s.length > 12);
      for (const s of new Set(same)) {
        console.log(`${code}/${f}: ${s.slice(0, 90)}`);
        count++;
      }
    }
  }
  console.log(`${count} strings identical to English.`);
  process.exit(0);
}

const key = process.env.ANTHROPIC_API_KEY;
const model = process.env.TRANSLATE_MODEL;
if (!key || !model) {
  console.error("Set ANTHROPIC_API_KEY and TRANSLATE_MODEL (a model id) in the environment.");
  process.exit(2);
}

const only = flag("--locale");
const onlyFile = flag("--file");

async function translate(code, file) {
  const source = readFileSync(join(ROOT, "en", file), "utf8");
  const targetPath = join(ROOT, code, file);
  const current = existsSync(targetPath) ? readFileSync(targetPath, "utf8") : "";
  const prompt = `Translate this TypeScript message catalog from English into ${LOCALES[code]}.

Rules:
- Output only the complete TypeScript file, no commentary and no code fences.
- Keep every export name, object key, array length, import and type annotation. The file must stay valid TypeScript. Change the import path "../../format" only if the English file's relative paths differ from yours (they do not).
- Translate string values only. Keep <tag>…</tag> markers around the equivalent words, {placeholders}, URLs, ids, kind/href/moves/local fields, and the text of function bodies' code (translate only the words inside their template strings; keep every f.… call).
- Proper nouns stay: Jason Grant, Hi Marley, Hypoth, Wren, Olllo, Klaviyo, Vertex, Ascent, Figma, Vercel, GitHub, LinkedIn, Substack, Next.js, React, Designing Forward.
- Voice: first person, plain, concrete, confident. Keep labels about as short as the English: they sit in a 296px side panel. Starters in ask.ts are at most 40 characters.
- Where a previous translation is given, keep its wording for strings whose English did not change.
- After "export const x = {…}" add "satisfies typeof En.x" using \`import type * as En from "../en/${file.replace(/\.ts$/, "")}"\`, as in the English file's sibling locales.

English file ${file}:
${source}

${current ? `Previous translation:\n${current}` : ""}`;
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model,
      max_tokens: 32000,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  if (!res.ok) throw new Error(`${code}/${file}: ${res.status} ${await res.text()}`);
  const body = await res.json();
  const text = body.content?.map((c) => c.text ?? "").join("") ?? "";
  mkdirSync(join(ROOT, code), { recursive: true });
  writeFileSync(targetPath, `${text.replace(/^```(?:ts|typescript)?\n|\n```\s*$/g, "").trim()}\n`);
  console.log(`wrote ${targetPath}`);
}

for (const code of Object.keys(LOCALES)) {
  if (only && code !== only) continue;
  for (const file of files) {
    if (onlyFile && file !== onlyFile) continue;
    await translate(code, file);
  }
}
console.log(
  "Done. Run `npx tsc --noEmit` and `npx biome format --write src/i18n`, then read the changes.",
);
