// Company decks (feature 012, FR-023): fails the build if a real deck, its registry or the
// store's credentials end up in this public repository. The only content allowed in the publish
// format is the fictional fixture under src/content/decks-example/. A check of the same kind as
// axe-check.mjs (constitution Principle III).
//
//   node scripts/check-deck-leaks.mjs

import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";

const FIXTURE = "src/content/decks-example/";
// Documents that describe the format in prose, and this script.
const DOCS = ["specs/012-company-decks/", "scripts/check-deck-leaks.mjs"];
const TEXT = /\.(?:json|html?|css|md|mdx|txt|ts|tsx|js|mjs|cjs|ya?ml|env|csv)$|^\.env/i;

const files = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" })
  .split("\0")
  .filter(Boolean);

const problems = [];
for (const file of files) {
  const base = file.split("/").pop() ?? "";
  if (!TEXT.test(base)) continue;
  let text;
  try {
    if (statSync(file).size > 5_000_000) continue;
    text = readFileSync(file, "utf8");
  } catch {
    continue;
  }
  if (/vercel_blob_rw_[A-Za-z0-9]/.test(text)) problems.push(`${file}: holds a Blob store token`);
  if (file.startsWith(FIXTURE) || DOCS.some((d) => file.startsWith(d))) continue;
  if (/"format"\s*:\s*"company-deck(?:-registry)?\/1"/.test(text)) {
    problems.push(`${file}: holds a published deck or registry (publish format)`);
  }
  if (/"passphrase"\s*:\s*\{\s*"kind"/.test(text)) {
    problems.push(`${file}: holds a deck passphrase entry`);
  }
}

const gitignore = readFileSync(".gitignore", "utf8");
if (!/^\.env\*\.local$/m.test(gitignore)) {
  problems.push(".gitignore no longer ignores .env*.local (the publish script's token file)");
}

if (problems.length) {
  console.error(`check-deck-leaks: ${problems.length} problem(s)`);
  for (const p of problems) console.error(`  ✗ ${p}`);
  process.exit(1);
}
console.log(`check-deck-leaks: ${files.length} tracked files, no deck content or store token`);
