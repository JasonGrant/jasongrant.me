#!/usr/bin/env node
// The pages every gate runs on, and the score each must reach, read from the work registry
// (feature 011, contracts/gates.md). A draft is never in a list: its address is a 404, and no
// automated check may load one.
//
//   node scripts/gate-urls.mjs --preset mobile --locale fr   # a Lighthouse CI config, on stdout
//   node scripts/gate-urls.mjs --list                        # every page and its band
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { loadTs } from "./lib/load-ts.mjs";

export const LOCALES = ["en", "fr", "de", "es", "pt", "it", "ko"];

// Long-form studies share one template and differ only in prose, so outside English one stands
// for all of them (constitution v2.0.0, Workflow & Quality Gates).
const SAMPLED_STUDY = "olllo/the-honest-post-mortem";

const CORE = ["", "/experience", "/writing", "/colophon"];

const { workEntries } = await loadTs("src/content/work/index.ts");

/** Pages to gate in a language: { path, performance, seo, chrome }. */
export function gatePages(locale) {
  const built = workEntries.filter((e) => e.state !== "draft");
  const studies = built.filter((e) => e.kind === "longform");
  if (studies.length > 0 && !studies.some((e) => e.id === SAMPLED_STUDY)) {
    throw new Error(`gate-urls: the sampled study ${SAMPLED_STUDY} is not built. Name another.`);
  }
  const work = built
    .filter((e) => locale === "en" || e.kind !== "reference")
    .filter((e) => locale === "en" || e.kind !== "longform" || e.id === SAMPLED_STUDY)
    .map((e) => ({
      path: e.path,
      performance: e.kind === "full" || e.kind === "reference" ? 0.9 : 0.95,
      // An unlisted page is noindex by design, which fails the crawl audit by design.
      seo: e.state === "released",
      // The replica-kit reference page has no site chrome around it.
      chrome: e.kind !== "reference",
    }));
  const core = CORE.map((path) => ({ path, performance: 0.95, seo: true, chrome: true }));
  return [...core, ...work].map((p) => ({
    ...p,
    path: `${locale === "en" ? "" : `/${locale}`}${p.path}` || "/",
  }));
}

// Company decks (feature 012, contracts/gates.md gate 4), on the fictional fixture the gate build
// serves. The door runs in both presets at 95+; three slides run on desktop only, in the 008
// deck's band, one of them a theme slide whose film starts by itself (added 2026-12-16). Lighthouse can't post the door's form, and a Cookie header it adds reaches the page but
// not its pictures, so each slide is opened through the fixture-only unlock link, with the
// fixture's published passphrase. Lighthouse scores the slide it lands on.
const DECK_DOOR = "/deck/example";
const DECK_SLIDES = ["cover", "picture", "story"].map(
  (slide) =>
    `/deck/example/unlock?passphrase=blue+harbour&next=${encodeURIComponent(`/deck/example/design-lead/${slide}`)}`,
);

function lighthouseConfig(preset, locale) {
  const base = "http://localhost:3000";
  const config = JSON.parse(readFileSync(`lighthouserc.${preset}.json`, "utf8"));
  const { collect, assert } = config.ci;
  const pages = gatePages(locale);
  const fixed = locale === "en" ? (collect.url ?? []) : []; // the deck, English only
  collect.url = [...pages.map((p) => `${base}${p.path}`), ...fixed];
  const least = (minScore) => ["error", { minScore }];
  const literal = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  assert.assertMatrix = [
    ...assert.assertMatrix,
    ...pages.map((p) => ({
      matchingUrlPattern: `^${literal(base + p.path)}/?$`,
      assertions: {
        "categories:performance": least(p.performance),
        "categories:accessibility": least(0.95),
        "categories:best-practices": least(0.95),
        "categories:seo": p.seo ? least(0.95) : ["off", {}],
        "cumulative-layout-shift": ["error", { maxNumericValue: 0 }],
      },
    })),
  ];
  if (locale === "en") {
    const band = (performance) => ({
      "categories:performance": least(performance),
      "categories:accessibility": least(0.95),
      "categories:best-practices": least(0.95),
      "categories:seo": ["off", {}],
      "cumulative-layout-shift": ["error", { maxNumericValue: 0 }],
    });
    collect.url.push(`${base}${DECK_DOOR}`);
    assert.assertMatrix.push({
      matchingUrlPattern: `^${literal(base + DECK_DOOR)}/?$`,
      assertions: band(0.95),
    });
    if (preset === "desktop") {
      collect.url.push(...DECK_SLIDES.map((p) => `${base}${p}`));
      assert.assertMatrix.push({
        matchingUrlPattern: `^${literal(`${base}/deck/example/design-lead/`)}`,
        assertions: band(0.9),
      });
    }
  }
  return config;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const flag = (name) => {
    const i = process.argv.indexOf(name);
    return i > -1 ? process.argv[i + 1] : undefined;
  };
  if (process.argv.includes("--list")) {
    for (const locale of LOCALES) {
      const pages = gatePages(locale);
      console.log(`${locale}: ${pages.length} pages`);
      for (const p of pages) {
        console.log(`  ${p.performance * 100}  ${p.seo ? "seo" : "   "}  ${p.path}`);
      }
    }
  } else {
    const preset = flag("--preset");
    const locale = flag("--locale") ?? "en";
    if (!["mobile", "desktop"].includes(preset) || !LOCALES.includes(locale)) {
      console.error("Usage: gate-urls.mjs --preset mobile|desktop --locale <code>  |  --list");
      process.exit(2);
    }
    console.log(JSON.stringify(lighthouseConfig(preset, locale), null, 2));
  }
}
