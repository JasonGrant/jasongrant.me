// Depth: which blocks of a page show (FR-009 to FR-011, research R6).
//
// Authors tag blocks with data-depth="1|2|3" (1 reads on its own). Every level is in the
// HTML. A page opens at level 2: with scripting on (html.js), globals.css hides level 3 from
// first paint, so nothing shifts when the page loads. For any other stop this module sets
// html[data-depth-max] and eases the height. Without scripting nothing is hidden (FR-010). Depth is not stored.

import type { Depth } from "./types";

const ATTR = "data-depth-max";
/** Where every page opens. globals.css assumes the same when the attribute is absent. */
export const DEFAULT_DEPTH: Depth = 2;

function levelOf(el: Element): number {
  return Number(el.getAttribute("data-depth"));
}

/** Blocks whose level is in (low, high]: outermost of those only, so a deeper block inside
 *  one that is already moving does not animate twice. */
function blocksBetween(low: number, high: number): HTMLElement[] {
  const hit = (el: Element) => levelOf(el) > low && levelOf(el) <= high;
  return Array.from(document.querySelectorAll<HTMLElement>("[data-depth]")).filter((el) => {
    if (!hit(el)) return false;
    for (let p = el.parentElement?.closest("[data-depth]"); p; ) {
      if (hit(p)) return false;
      p = p.parentElement?.closest("[data-depth]");
    }
    return true;
  });
}

function wordsIn(el: Element, f: { wordCount: (t: string) => number }): number {
  return f.wordCount(el.textContent ?? "");
}

/** Words a visitor would read at this depth: untagged text plus tagged blocks up to it. */
export function wordsAtDepth(depth: Depth, f: { wordCount: (t: string) => number }): number {
  const main = document.querySelector("main");
  if (!main) return 0;
  const clone = main.cloneNode(true) as HTMLElement;
  for (const n of Array.from(clone.querySelectorAll("[data-translation-note], script, style"))) {
    n.remove();
  }
  // Levels nest (a sentence inside a section), so every deeper block goes, wherever it sits.
  for (const el of Array.from(clone.querySelectorAll("[data-depth]"))) {
    if (levelOf(el) > depth) el.remove();
  }
  return wordsIn(clone, f);
}

function isVisible(el: HTMLElement): boolean {
  return el.getClientRects().length > 0;
}

/** Applies a depth to the page, easing blocks open or shut unless motion is reduced. */
export function applyDepth(depth: Depth, animate: boolean): void {
  const html = document.documentElement;
  const current = Number(html.getAttribute(ATTR) ?? DEFAULT_DEPTH) as Depth;
  if (current === depth) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const blocks = blocksBetween(Math.min(current, depth), Math.max(current, depth));

  const set = () => {
    if (depth === DEFAULT_DEPTH) html.removeAttribute(ATTR);
    else html.setAttribute(ATTR, String(depth));
  };

  if (!animate || reduce) {
    set();
    return;
  }

  if (depth > current) {
    set();
    for (const el of blocks) {
      if (el.hasAttribute("data-inline") || !isVisible(el)) continue;
      const h = el.getBoundingClientRect().height;
      el.animate(
        [
          { height: "0px", opacity: 0, overflow: "hidden", offset: 0 },
          { height: `${h}px`, opacity: 0, overflow: "hidden", offset: 0.44 },
          { height: `${h}px`, opacity: 1, overflow: "hidden", offset: 1 },
        ],
        { duration: 720, easing: "ease" },
      );
    }
    return;
  }

  // Closing: fade out, then collapse, then hide.
  const running = blocks.filter((el) => !el.hasAttribute("data-inline") && isVisible(el));
  if (running.length === 0) {
    set();
    return;
  }
  const anims = running.map((el) => {
    const h = el.getBoundingClientRect().height;
    return el.animate(
      [
        { height: `${h}px`, opacity: 1, overflow: "hidden", offset: 0 },
        { height: `${h}px`, opacity: 0, overflow: "hidden", offset: 0.55 },
        { height: "0px", opacity: 0, overflow: "hidden", offset: 1 },
      ],
      { duration: 720, easing: "ease", fill: "forwards" },
    );
  });
  Promise.all(anims.map((a) => a.finished.catch(() => undefined))).then(() => {
    set();
    for (const a of anims) a.cancel();
  });
}
