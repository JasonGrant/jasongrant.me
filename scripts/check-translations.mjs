#!/usr/bin/env node
// Compares the translated Work section with its English source (feature 011, tasks T090 to T092).
// Types already catch a missing key. This catches what types cannot: a dropped list item, a lost
// link or code marker, a changed number, a sentence left in English.
//
//   node scripts/check-translations.mjs [--locale de] [--quiet]
//
// Problems fail the run. Notes are for a person to read: a translation much shorter or longer
// than usual, or with a different number of sentences, is often fine and sometimes a dropped line.
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { loadTs } from "./lib/load-ts.mjs";

const ROOT = "src/i18n/messages";
const at = process.argv.indexOf("--locale");
const LOCALES = at > -1 ? [process.argv[at + 1]] : ["fr", "de", "es", "pt", "it", "ko"];
const quiet = process.argv.includes("--quiet");
const files = readdirSync(join(ROOT, "en")).filter((f) => /^work(-.+)?\.ts$/.test(f));

const problems = [];
const notes = [];

const sorted = (list) => [...list].sort().join(" ");
const markers = (s) => sorted(s.match(/<\/?[\w-]+>|\{\w+\}/g) ?? []);
const code = (s) => sorted([...s.matchAll(/<code>(.*?)<\/code>/g)].map((m) => m[1]));
const plain = (s) => s.replace(/<code>.*?<\/code>/g, " ").replace(/<[^>]+>/g, "");
// 1,024 and 1.024 and 1 024 are one number, and so are 0.5 and 0,5.
const numbers = (s) =>
  plain(s)
    // A date may be written 2026-01-13, 13.01.2026, 13/01/2026 or with the month's name, so only
    // the year and the day are compared.
    .replace(/(\d{4})-\d{2}-0?(\d{1,2})/g, " $1 $2 ")
    // Q2 may be written out, as in "deuxième trimestre".
    .replace(/\bQ[1-4]\b/g, " ")
    .replace(/\b0?(\d{1,2})[./]\d{2}[./](\d{4})\b/g, " $2 $1 ")
    .replace(/(\d)[.,\u00a0\u202f](?=\d)/g, "$1")
    .match(/\d+/g) ?? [];
const sentences = (s) => (plain(s).match(/[.!?](?=[\s"”»'’)]|$)/g) ?? []).length;

function compare(en, other, path, locale) {
  if (typeof en === "string") {
    if (typeof other !== "string" || (en && !other.trim())) return problems.push(`${path}: empty`);
    if (markers(en) !== markers(other)) {
      problems.push(`${path}: markers differ: ${markers(en)} | ${markers(other)}`);
    }
    if (code(en) !== code(other)) problems.push(`${path}: code differs: ${code(other)}`);
    if (path.endsWith(".alt") && other.length > 140) {
      problems.push(`${path}: alt is ${other.length} characters, the limit is 140`);
    }
    const left = numbers(other);
    for (const n of numbers(en)) {
      const i = left.indexOf(n);
      if (i > -1) left.splice(i, 1);
      else problems.push(`${path}: ${n} is missing: ${other.slice(0, 90)}`);
    }
    if (left.length > 0) notes.push(`${path}: extra numbers ${left.join(", ")}`);
    const words = plain(en)
      .split(/\s+/)
      .filter((w) => /[a-z]{3}/.test(w)).length;
    if (en === other && words >= 4) problems.push(`${path}: still in English: ${en.slice(0, 70)}`);
    if (en.length > 80) {
      const ratio = other.length / en.length;
      const [low, high] = locale === "ko" ? [0.35, 0.95] : [0.8, 1.55];
      if (ratio < low || ratio > high) notes.push(`${path}: length is ${ratio.toFixed(2)}x`);
      if (Math.abs(sentences(en) - sentences(other)) > 1) {
        notes.push(`${path}: ${sentences(en)} sentences became ${sentences(other)}`);
      }
    }
    return;
  }
  if (Array.isArray(en) && (!Array.isArray(other) || en.length !== other.length)) {
    return problems.push(`${path}: ${en.length} items became ${other?.length}`);
  }
  for (const k of Object.keys(en)) {
    if (other?.[k] === undefined) problems.push(`${path}.${k}: missing`);
    else compare(en[k], other[k], `${path}.${k}`, locale);
  }
  for (const k of Object.keys(other ?? {}))
    if (!(k in en)) problems.push(`${path}.${k}: not in English`);
}

for (const locale of LOCALES) {
  for (const f of files) {
    const path = join(ROOT, locale, f);
    if (!existsSync(path)) {
      problems.push(`${locale}/${f}: no such file`);
      continue;
    }
    const en = await loadTs(join(ROOT, "en", f));
    const other = await loadTs(path);
    for (const name of Object.keys(en))
      compare(en[name], other[name], `${locale}/${f} ${name}`, locale);
  }
}

if (!quiet && notes.length > 0)
  console.log(`${notes.join("\n")}\n\n${notes.length} notes to read.\n`);
if (problems.length > 0) {
  console.error(`${problems.join("\n")}\n\n${problems.length} problems.`);
  process.exit(1);
}
console.log(`Translations match the English structure in ${LOCALES.join(", ")}.`);
