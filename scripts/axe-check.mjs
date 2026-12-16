#!/usr/bin/env node
import AxeBuilder from "@axe-core/playwright";
// Run axe-core via Playwright's bundled Chromium so the browser is
// version-locked to whatever this script depends on, not the runner's
// system Chrome. Fails the process on any WCAG 2.1 AA violation.
import { chromium } from "playwright";
import { LOCALES, gatePages } from "./gate-urls.mjs";

const ASK = process.env.AXE_BASE ?? "http://localhost:3000";

// English also runs these fixed pages: the deck and Ask Jason states have no other language
// (the deck is untranslated, and the widget's states are played from one scripted stand-in).
const STATIC_URLS = [
  // Unlisted presentation deck (constitution v1.3.0). "ci" is the CI
  // placeholder for the secret segment (DECK_SLUG=ci at build); the real
  // value never appears in this repo. See specs/008-presentation-deck/.
  `${ASK}/deck/ci/intro/cover`,
  `${ASK}/deck/ci/internationalization/the-cascade`,
  `${ASK}/deck/ci/internationalization/translation-flow`,
  `${ASK}/deck/ci/app-shell/overview`,
  `${ASK}/deck/ci/app-shell/baseline`,
  `${ASK}/deck/ci/app-shell/outcome`,
  // Ask Jason widget (feature 009): the panel open in every state of its spec's FR-030,
  // played from the scripted stand-in (the gate build sets NEXT_PUBLIC_ASK_JASON_API=standin).
  // &fast=1 skips the waiting; the panel marks itself data-ask-settled once it stops moving.
  `${ASK}/?ask=empty&open=1&fast=1`,
  `${ASK}/?ask=answer-1&open=1&fast=1`,
  `${ASK}/?ask=answer-3&open=1&fast=1`,
  `${ASK}/?ask=options&open=1&fast=1`,
  `${ASK}/?ask=deflect&open=1&fast=1`,
  `${ASK}/?ask=none&open=1&fast=1`,
  `${ASK}/?ask=correction-text&open=1&fast=1`,
  `${ASK}/?ask=correction-options&open=1&fast=1`,
  `${ASK}/?ask=long&open=1&fast=1`,
  `${ASK}/?ask=error-event&open=1&fast=1`,
  `${ASK}/?ask=no-meta&open=1&fast=1`,
  `${ASK}/?ask=drop&open=1&fast=1`,
  `${ASK}/?ask=too-long&open=1&fast=1`,
  `${ASK}/?ask=not-text&open=1&fast=1`,
  `${ASK}/?ask=address-limit&open=1&fast=1`,
  `${ASK}/?ask=countdown&open=1&fast=1`,
  `${ASK}/?ask=turn-limit&open=1&fast=1`,
  `${ASK}/?ask=session-closed&open=1&fast=1`,
  `${ASK}/?ask=session-expired&open=1&fast=1`,
  `${ASK}/?ask=capped-health&open=1&fast=1`,
  `${ASK}/?ask=down-health&open=1&fast=1`,
  `${ASK}/?ask=old-version&open=1&fast=1`,
  `${ASK}/?ask=capped-session&open=1&fast=1`,
  `${ASK}/?ask=unavailable-chat&open=1&fast=1`,
  `${ASK}/?ask=voice-on&open=1&fast=1`,
  `${ASK}/?ask=bot-pass&open=1&fast=1`,
  `${ASK}/?ask=bot-fail&open=1&fast=1`,
  `${ASK}/?ask=bot-interactive&open=1&fast=1`,
  `${ASK}/?ask=answer-3&open=1&fast=1&container=sheet`,
  `${ASK}/?ask=options&open=1&fast=1&container=sheet`,
  // The loading state needs real timing: health takes two seconds in this scenario.
  `${ASK}/?ask=slow-health&open=1`,
];

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];

// Every page in the gate list (scripts/gate-urls.mjs, from the work registry), in every language,
// in all three themes, in seven states of the configuration bar. `--locale fr` runs one language
// (CI shards by language); with no flag every language runs.
const THEMES = ["dark", "light", "contrast"];
// closed: the docked bar hidden; open: the bar showing; then each tab opened from its switch,
// which are the first four switches in the bar (Language, Accessibility, Inspect, Gates).
const TABS = ["lang", "a11y", "inspect", "gates"];

const flag = process.argv.indexOf("--locale");
const only = flag > -1 ? process.argv[flag + 1] : null;
const locales = only ? LOCALES.filter((l) => l === only) : LOCALES;
if (locales.length === 0) {
  console.error(`Unknown --locale ${only}`);
  process.exit(2);
}

const browser = await chromium.launch();
let totalViolations = 0;
let scans = 0;

async function scan(page, label) {
  // Give intersection observers a beat to settle reveal animations.
  await page.waitForTimeout(400);
  // Then let fades finish: text scanned halfway through one fails on contrast it never keeps.
  await page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter((a) => a.effect?.getComputedTiming().endTime !== Number.POSITIVE_INFINITY)
        .map((a) => a.finished.catch(() => undefined)),
    ),
  );
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  scans++;
  if (results.violations.length === 0) return;
  totalViolations += results.violations.length;
  console.log(`\n${label}`);
  for (const v of results.violations) {
    console.log(`  ✗ ${v.id} (${v.impact}) — ${v.help}`);
    for (const n of v.nodes) {
      console.log(`      target: ${n.target.join(", ")}`);
      const reason = n.any?.[0]?.message || n.failureSummary || "";
      if (reason) console.log(`      reason: ${reason}`);
    }
  }
}

for (const locale of locales) {
  const pages = gatePages(locale);
  for (const theme of THEMES) {
    for (const closed of [true, false]) {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      await context.addInitScript(
        ([t, c]) => {
          localStorage.setItem("jg.theme", t);
          if (c) localStorage.setItem("jg.bar", "hidden");
        },
        [theme, closed],
      );
      const page = await context.newPage();
      for (const { path, chrome } of pages) {
        const url = `${ASK}${path}`;
        // A page with no site chrome has no bar to open: one scan per theme covers it.
        if (!chrome && !closed) continue;
        await page.goto(url, { waitUntil: "networkidle" });
        if (closed) {
          await scan(page, `${url} [${locale}, ${theme}, bar closed]`);
          continue;
        }
        await scan(page, `${url} [${locale}, ${theme}, bar open]`);
        // The deepest level shows content no other scan reaches; then back to the default.
        const depth = page.locator("[data-config-bar] input[type=radio]");
        await depth.nth(2).check({ force: true });
        await scan(page, `${url} [${locale}, ${theme}, everything]`);
        await depth.nth(1).check({ force: true });
        // Each tab, opened from its switch, scanned, then closed again.
        const switches = page.getByRole("switch");
        for (const [i, tab] of TABS.entries()) {
          await switches.nth(i).click();
          await scan(page, `${url} [${locale}, ${theme}, ${tab} tab]`);
          await switches.nth(i).click();
        }
      }
      await context.close();
    }
    console.log(`${locale} ${theme}: done (${scans} scans so far)`);
  }
}

// English also covers the deck and the Ask Jason states, once, in the default theme.
if (locales.includes("en")) {
  const context = await browser.newContext();
  const page = await context.newPage();
  for (const url of STATIC_URLS) {
    console.log(`\nTesting ${url}`);
    await page.goto(url, { waitUntil: "networkidle" });
    if (url.includes("ask=slow-health")) {
      // Loading state: the panel is open and shows "Connecting…" while health is slow.
      // innerText follows text-transform, and this line is set in capitals, so match any case.
      await page.waitForFunction(() => /connecting/i.test(document.body.innerText), null, {
        timeout: 15000,
      });
    } else if (url.includes("?ask=")) {
      // Ask Jason: wait for the scenario to play out and the panel to stop moving.
      await page.waitForSelector('[data-ask-settled="true"]', { timeout: 20000 });
    }
    await scan(page, url);
  }
  await context.close();
}

// Company decks (feature 012, contracts/gates.md gate 3), on the fictional fixture the gate build
// serves (DECK_STORE=fixture). One color mode: deck pages don't take the site's themes. The deck is
// unlocked through the door's form with the fixture's passphrase, as a visitor would.
if (locales.includes("en")) {
  const decks = [
    ["desktop", { viewport: { width: 1440, height: 900 } }],
    ["375x812", { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true }],
  ];
  for (const [size, options] of decks) {
    const context = await browser.newContext(options);
    const page = await context.newPage();
    const at = (path) => `${ASK}${path} [${size}]`;
    await page.goto(`${ASK}/deck/example?via=cv`, { waitUntil: "networkidle" });
    await scan(page, at("/deck/example (door)"));
    await page.fill("#deck-pass", "wrong words");
    await Promise.all([page.waitForURL(/e=wrong/), page.click("button[type=submit]")]);
    await scan(page, at("/deck/example (door, wrong passphrase)"));
    await page.fill("#deck-pass", "blue harbour");
    await Promise.all([page.waitForURL(/design-lead\/cover/), page.click("button[type=submit]")]);
    await scan(page, at("/deck/example/design-lead/cover (first slide; on a phone, the stack)"));
    if (size === "desktop") {
      // Films start by themselves, muted, with captions in the bar under them (FR-014); then
      // with sound, captions off and the captions button showing (FR-014b, FR-014c). Playwright's Chromium can't decode
      // H.264, so here a film's load error is ignored: otherwise the player would give way to
      // the still before it could be scanned. (A real failure is checked by hand: verification.md.)
      await page.addInitScript(() => {
        const add = HTMLMediaElement.prototype.addEventListener;
        HTMLMediaElement.prototype.addEventListener = function (type, ...rest) {
          if (type !== "error") add.call(this, type, ...rest);
        };
      });
      await page.goto(`${ASK}/deck/example/design-lead/story`, { waitUntil: "networkidle" });
      await page.waitForSelector(".deck-film-player video");
      await scan(page, at("/deck/example/design-lead/story (film playing muted, captions on)"));
      await page.click('[data-film-ctl="sound"]');
      await page.waitForSelector('[data-film-ctl="captions"]:not([hidden])');
      await scan(page, at("/deck/example/design-lead/story (sound on)"));
      await page.goto(`${ASK}/deck/example/design-lead/film`, { waitUntil: "networkidle" });
      await page.waitForSelector(".deck-film-player video");
      await scan(page, at("/deck/example/design-lead/film (a film without captions)"));
      await page.goto(`${ASK}/deck/example/design-lead/links`, { waitUntil: "networkidle" });
      await scan(page, at("/deck/example/design-lead/links (last slide)"));
    }
    await page.goto(`${ASK}/deck/example`, { waitUntil: "networkidle" });
    await scan(page, at("/deck/example (door, listing the deck held)"));
    for (const path of ["/deck/example/ops-lead/cover", "/deck/example-closed", "/deck/nobody"]) {
      await page.goto(`${ASK}${path}`, { waitUntil: "networkidle" });
      await scan(page, at(`${path} (retired or neutral)`));
    }
    await context.close();
  }
}

await browser.close();

console.log(`\n${scans} scans.`);
if (totalViolations > 0) {
  console.log(`${totalViolations} total violations. Failing.`);
  process.exit(1);
}
console.log("All routes pass WCAG 2.1 AA.");
