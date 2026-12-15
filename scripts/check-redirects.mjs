#!/usr/bin/env node
// Asks the live retired domains whether they redirect as redirects/map.mjs says (feature 011,
// contracts/redirects.md). It makes real requests, so it is run by hand, not in CI.
//
//   node scripts/check-redirects.mjs                        # all three domains
//   node scripts/check-redirects.mjs --domain wrenpod.com   # one
//   node scripts/check-redirects.mjs --domain hypoth.ai --fallback
//
// Run it before a switch (it fails: the old site is still up), after it, and after any change.
import { domains, slashForms, target } from "../redirects/map.mjs";

const at = process.argv.indexOf("--domain");
const only = at > -1 ? process.argv[at + 1] : null;
const fallback = process.argv.includes("--fallback");
const selected = domains.filter((d) => !only || d.domain === only);
if (selected.length === 0) {
  console.error(`Unknown --domain ${only}. Known: ${domains.map((d) => d.domain).join(", ")}`);
  process.exit(2);
}

const request = (url) =>
  fetch(url, { redirect: "manual", signal: AbortSignal.timeout(15000) }).then(
    (res) => ({ status: res.status, location: res.headers.get("location") }),
    (e) => ({ status: 0, location: null, error: e.cause?.code ?? e.message }),
  );
const same = (a, b) => a !== null && new URL(a).href === new URL(b).href;

const failures = [];
let asked = 0;
async function expectHop(from, to) {
  asked++;
  const { status, location, error } = await request(from);
  if (status === 308 && same(location, to)) return;
  failures.push(
    `${from}\n    expected 308 to ${to}\n    got ${error ?? `${status} ${location ?? ""}`}`,
  );
}

const targets = new Set();
for (const d of selected) {
  for (const [path, to] of Object.entries(d.known)) {
    if (fallback && d.files?.includes(path)) continue;
    targets.add(target(to));
    for (const host of [d.domain, `www.${d.domain}`]) {
      for (const form of slashForms(path)) await expectHop(`https://${host}${form}`, target(to));
    }
  }
  // Once per domain: plain http, and a query string that has to survive.
  const [path, to] = Object.entries(d.known)[0];
  await expectHop(`http://${d.domain}${path}`, target(to));
  await expectHop(`https://${d.domain}${path}?ref=check`, `${target(to)}?ref=check`);
  // A path that never existed is redirected too, but how many steps it takes is not promised.
  const odd = await request(`https://${d.domain}/never-existed`);
  console.log(`${d.domain}/never-existed: ${odd.error ?? `${odd.status} ${odd.location ?? ""}`}`);
}
for (const url of targets) {
  asked++;
  const { status, location, error } = await request(url);
  if (status !== 200)
    failures.push(`${url}\n    expected 200\n    got ${error ?? `${status} ${location ?? ""}`}`);
}

if (failures.length > 0) {
  console.error(`\n${failures.join("\n")}\n\n${failures.length} of ${asked} requests are wrong.`);
  process.exit(1);
}
console.log(`${asked} requests, every known address answers with one 308 to its page.`);
