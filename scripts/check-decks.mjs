// Company decks (feature 012): checks passphrase matching, cookie signing and the fictional
// fixture (contracts/gates.md). A check of the same kind as axe-check.mjs, not a test suite
// (constitution Principle III). Exits 1 on any failure.
//
//   node --experimental-strip-types scripts/check-decks.mjs

import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { signTries, signUnlock, verifyTries, verifyUnlock } from "../src/lib/decks/cookies.ts";
import { hashPassphrase, normalize, verifyPassphrase } from "../src/lib/decks/passphrase.ts";
import { assertManifest, assertRegistry } from "../src/lib/decks/types.ts";
import { dropCaps, typedCaps } from "./lib/deck-convert.mjs";

process.env.DECK_COOKIE_SECRET ??= "check-decks-placeholder-not-a-secret-0";

const failures = [];
const check = (ok, what) => {
  if (!ok) failures.push(what);
};

// 1. Normalization (contracts/gates.md).
const same = (a, b, kind) => normalize(a, kind) === normalize(b, kind);
check(same("Blue  Harbour", "blue-harbour", "phrase"), "phrase: spaces and hyphens");
check(same("blue-harbour", "BLUEHARBOUR", "phrase"), "phrase: case");
check(same("blue_harbour#", "blue harbour", "phrase"), "phrase: underscores and #");
check(same("R-0042", "r42", "job"), "job: R prefix and leading zeros");
check(same("R-0042", "#42", "job"), "job: # and leading zeros");
check(same("JR104562", "104562", "job"), "job: JR prefix");
check(same("REQ-77", "77", "job"), "job: REQ prefix");
check(!same("R-0042", "42", "phrase"), "phrase must keep the R and the zeros");
check(!same("R-0042", "R-0043", "job"), "different job numbers must differ");

// 2. Hash and verify.
const entry = hashPassphrase("Blue Harbour", "phrase");
check(verifyPassphrase("blue-harbour", entry), "verify: normalized match");
check(!verifyPassphrase("blue harbor", entry), "verify: a near miss must fail");
check(!verifyPassphrase("", entry), "verify: empty must fail");
const entry2 = hashPassphrase("Blue Harbour", "phrase");
check(entry.salt !== entry2.salt && entry.hash !== entry2.hash, "hash: salts must differ");

// 3. Cookies.
const now = Date.UTC(2026, 11, 15);
const unlock = signUnlock("example", "design-lead", 1, now);
check(verifyUnlock(unlock, "example", "design-lead", now) === 1, "unlock: round trip");
check(verifyUnlock(unlock, "other-co", "design-lead", now) === null, "unlock: other company");
check(verifyUnlock(unlock, "example", "research-lead", now) === null, "unlock: other role");
check(
  verifyUnlock(unlock, "example", "design-lead", now + 31 * 24 * 3600 * 1000) === null,
  "unlock: expires after 30 days",
);
const tampered = unlock.replace(".1.", ".2.");
check(verifyUnlock(tampered, "example", "design-lead", now) === null, "unlock: generation tamper");
const tries = signTries("example", { count: 3, windowStart: Math.floor(now / 1000) });
check(verifyTries(tries, "example", now).count === 3, "tries: round trip");
check(verifyTries(tries, "other-co", now).count === 0, "tries: other company resets");

// 4. The fixture.
const root = "src/content/decks-example/decks";
const registry = assertRegistry(JSON.parse(readFileSync(path.join(root, "registry.json"), "utf8")));
check(registry !== null, "fixture: registry is well formed");
const expected = {
  "example/design-lead": "blue harbour",
  "example/research-lead": "r42",
  "example/ops-lead": "quiet orchard",
  "example-closed/generalist": "night ferry",
};
if (registry) {
  for (const [company, c] of Object.entries(registry.companies)) {
    const seen = new Set();
    for (const [role, deck] of Object.entries(c.decks)) {
      const key = `${company}/${role}`;
      const dir = path.join(root, company, role, deck.version);
      const manifest = assertManifest(
        JSON.parse(readFileSync(path.join(dir, "manifest.json"), "utf8")),
        company,
        role,
      );
      check(manifest !== null, `fixture: ${key} manifest is well formed`);
      if (manifest) {
        for (const s of manifest.slides) {
          check(existsSync(path.join(dir, "slides", `${s.id}.html`)), `fixture: ${key}/${s.id}`);
        }
        for (const m of manifest.media) {
          check(existsSync(path.join(root, company, role, "media", m.file)), `fixture: ${m.file}`);
        }
      }
      check(
        expected[key] !== undefined && verifyPassphrase(expected[key], deck.passphrase),
        `fixture: ${key} passphrase matches README`,
      );
      for (const other of seen) {
        check(!verifyPassphrase(other, deck.passphrase), `fixture: ${key} shares a passphrase`);
      }
      seen.add(expected[key]);
    }
  }
  const slideFiles = readdirSync(root, { recursive: true }).filter((f) =>
    String(f).endsWith(".html"),
  );
  for (const f of slideFiles) {
    const html = readFileSync(path.join(root, String(f)), "utf8");
    check(!/<script|\son\w+=|javascript:/i.test(html), `fixture: ${f} holds script`);
    check(!/uppercase|small-caps/i.test(html), `fixture: ${f} sets all caps`);
  }
}

// 5. No all caps on slides (the site's rule since 010).
const caps = (style) => dropCaps(style).style.replace(/\s+/g, "");
check(
  caps("font-size:24px; letter-spacing:3px; text-transform:uppercase; color:#908a7b") ===
    "font-size:24px;color:#908a7b",
  "caps: uppercase and its tracking go",
);
check(
  caps("letter-spacing:-1px; text-transform: UPPERCASE") === "letter-spacing:-1px",
  "caps: negative tracking stays",
);
check(caps("font-variant: all-small-caps; color:red") === "color:red", "caps: small caps go");
check(
  caps("letter-spacing:0.2em; color:red") === "letter-spacing:0.2em;color:red",
  "caps: tracking without caps stays",
);
check(caps("text-transform: capitalize") === "text-transform:capitalize", "caps: capitalize stays");
check(typedCaps("PREPARED FOR EXAMPLE LTD").length === 1, "caps: a typed run is reported");
check(typedCaps("AI and UX at a SaaS company").length === 0, "caps: acronyms pass");

if (failures.length) {
  console.error(`check-decks: ${failures.length} failure(s)`);
  for (const f of failures) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log("check-decks: passphrases, cookies and the fixture are in order");
