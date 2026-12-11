#!/usr/bin/env node
// Asserts the data behind the Inspect overlay is real (feature 010, User Story 4):
//   - every `inspectable("Name", "src/...")` names a file that exists
//   - every token name in src/components/config/inspectTokens.ts exists in src/styles/tokens.css
//
//   node scripts/check-inspect-data.mjs
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const failures = [];

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(tsx?|jsx?)$/.test(name)) out.push(p);
  }
  return out;
}

let marked = 0;
for (const file of walk("src")) {
  const text = readFileSync(file, "utf8");
  for (const m of text.matchAll(/inspectable\(\s*"([^"]+)"\s*,\s*"([^"]+)"/g)) {
    marked++;
    if (!existsSync(m[2]))
      failures.push(`${file}: inspectable("${m[1]}") names a file that does not exist: ${m[2]}`);
  }
}

const tokens = readFileSync("src/styles/tokens.css", "utf8");
const declared = new Set([...tokens.matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
const mapped = readFileSync("src/components/config/inspectTokens.ts", "utf8");
let checked = 0;
for (const m of mapped.matchAll(/"(--[a-z0-9-]+)"/g)) {
  checked++;
  if (!declared.has(m[1])) failures.push(`inspectTokens.ts: ${m[1]} is not declared in tokens.css`);
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(
  `check-inspect-data: ${marked} inspectable components and ${checked} token names are real.`,
);
