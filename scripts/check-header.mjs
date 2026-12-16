#!/usr/bin/env node
// No two controls in the site header may overlap, and none may be clipped, at any width from
// 320px up, in any language or theme, with the configuration bar shown or hidden, and with the
// link back to a company deck (feature 011, FR-049, SC-004, contracts/header-nav.md; feature 012,
// FR-044). Needs a production build being served.
//
//   node scripts/check-header.mjs [--base http://localhost:3000] [--locale de]
import { chromium } from "playwright";

const flag = (name, fallback) => {
  const i = process.argv.indexOf(name);
  return i > -1 ? process.argv[i + 1] : fallback;
};
const BASE = flag("--base", "http://localhost:3000");
const ONLY = flag("--locale", null);
const LOCALES = ["en", "fr", "de", "es", "pt", "it", "ko"].filter((l) => !ONLY || l === ONLY);
const WIDTHS = [320, 375, 414, 768, 1024, 1099, 1100, 1440, 2560];
const THEMES = ["dark", "light", "contrast"];

/** Runs in the page: every visible control in the header, its box, and what is wrong with it. */
function inspect() {
  const header = document.querySelector("header");
  if (!header) return ["no header"];
  if (!header.querySelector("a[data-deck-return]")) return ["no link back to the deck"];
  const visible = [...header.querySelectorAll("a, button")].filter((el) =>
    el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }),
  );
  const name = (el) =>
    (el.getAttribute("aria-label") ?? el.textContent ?? "").trim().replace(/\s+/g, " ");
  const problems = [];
  const boxes = visible.map((el) => ({ el, name: name(el), r: el.getBoundingClientRect() }));
  for (const { el, name: n, r } of boxes) {
    if (r.left < 0 || r.right > document.documentElement.clientWidth) {
      problems.push(`"${n}" runs off the page`);
    }
    if (el.scrollWidth > el.clientWidth + 1) problems.push(`"${n}" is clipped`);
    if (r.height < 24 || r.width < 24) {
      // The wordmark is inline text; its target is checked by its spacing instead.
      if (!el.matches("header > a")) problems.push(`"${n}" is ${r.width}x${r.height}`);
    }
  }
  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i].r;
      const b = boxes[j].r;
      const w = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (w > 0.5 && h > 0.5) problems.push(`"${boxes[i].name}" overlaps "${boxes[j].name}"`);
    }
  }
  // Anything pinned over the header would cover it just as well (the old Configure button did).
  for (const { el, name: n, r } of boxes) {
    const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    if (top && !el.contains(top) && !top.contains(el)) problems.push(`"${n}" is covered`);
  }
  if (document.documentElement.scrollWidth > document.documentElement.clientWidth) {
    problems.push("the page scrolls sideways");
  }
  return problems;
}

const browser = await chromium.launch();
let checks = 0;
const failures = [];
for (const bar of ["shown", "hidden"]) {
  for (const theme of THEMES) {
    const context = await browser.newContext();
    // Every layout carries the company-deck return link too (feature 012, FR-044), the header's
    // longest form: the same links with one more at the end.
    await context.addCookies([
      { name: "jg_deck", value: "example/design-lead/cover", url: BASE, sameSite: "Lax" },
    ]);
    await context.addInitScript(
      ([t, b]) => {
        localStorage.setItem("jg.theme", t);
        if (b === "hidden") localStorage.setItem("jg.bar", "hidden");
      },
      [theme, bar],
    );
    const page = await context.newPage();
    for (const locale of LOCALES) {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(`${BASE}${locale === "en" ? "/" : `/${locale}`}`, { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      // The deck link is added after hydration; give it the time a visitor's browser would.
      await page.waitForSelector("header a[data-deck-return]", { timeout: 5000 }).catch(() => {});
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 900 });
        checks++;
        for (const p of await page.evaluate(inspect)) {
          failures.push(`${locale} ${width}px ${theme}, bar ${bar}: ${p}`);
        }
      }
    }
    await context.close();
  }
}
await browser.close();

if (failures.length > 0) {
  console.error(`${failures.slice(0, 40).join("\n")}\n\n${failures.length} problems.`);
  process.exit(1);
}
console.log(`Header: ${checks} layouts, no overlap and nothing clipped.`);
