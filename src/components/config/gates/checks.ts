// The six live checks on the current page (contracts/gates.md, research R12). Each one measures
// the real page and is instant; the panel paces the steps so a person can follow. The page
// column and its chrome are measured, never the configuration bar or bottom bar.

export type CheckId = "cls" | "contrast" | "size" | "headings" | "links" | "lang";

export interface CheckResult {
  id: CheckId;
  pass: boolean;
  /** Machine value; the panel formats it for the page's language. */
  value: number | boolean | { n: number; total: number } | string;
}

const TOOL = "[data-config-bar],[data-dock],[data-overlay]";
/** Also left out of the layout-shift check (FR-025): the chat input and the blur around it
 *  follow the bottom bar, for a moment longer than browsers credit to the visitor's click. The
 *  name is neutral on purpose: the widget's own markers must not appear in a build without it
 *  (scripts/check-ask-jason-bundle.mjs). */
const CHAT = "[data-chat]";
/** Recreated screens of other products: pictures, with their own type and headings. */
const PICTURE = ".replicaFrame";

function pageRoot(): HTMLElement {
  return (document.querySelector("[data-chrome-shell]") as HTMLElement) ?? document.body;
}

function visible(el: HTMLElement): boolean {
  if (el.closest(`${TOOL},${PICTURE}`) || el.closest("[hidden],[inert]")) return false;
  const cs = getComputedStyle(el);
  return cs.visibility !== "hidden" && cs.display !== "none" && el.getClientRects().length > 0;
}

/** Elements that directly hold text a visitor reads. */
function textElements(): HTMLElement[] {
  const out: HTMLElement[] = [];
  const walker = document.createTreeWalker(pageRoot(), NodeFilter.SHOW_TEXT);
  const seen = new Set<HTMLElement>();
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const el = n.parentElement;
    if (!el || seen.has(el) || !n.textContent?.trim()) continue;
    if (["SCRIPT", "STYLE", "NOSCRIPT"].includes(el.tagName)) continue;
    // Logos and other drawn text (SVG) are pictures, not text a visitor reads.
    if (el.closest("svg") || !visible(el)) continue;
    seen.add(el);
    out.push(el);
  }
  return out;
}

function parse(c: string): [number, number, number, number] | null {
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const p = m[1]
    .split(/[ ,/]+/)
    .filter(Boolean)
    .map(Number);
  if (p.length < 3) return null;
  return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
}

function lum([r, g, b]: number[]): number {
  const f = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function ratio(a: number[], b: number[]): number {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

function backgroundOf(el: HTMLElement): number[] {
  for (let n: HTMLElement | null = el; n; n = n.parentElement) {
    const c = parse(getComputedStyle(n).backgroundColor);
    if (c && c[3] > 0.99) return c;
  }
  return parse(getComputedStyle(document.body).backgroundColor) ?? [255, 255, 255, 1];
}

export function lowestContrast(): number {
  let low = Number.POSITIVE_INFINITY;
  for (const el of textElements()) {
    const fg = parse(getComputedStyle(el).color);
    if (!fg) continue;
    low = Math.min(low, ratio(fg, backgroundOf(el)));
  }
  return Number.isFinite(low) ? low : 21;
}

export function smallestText(): number {
  let low = Number.POSITIVE_INFINITY;
  for (const el of textElements())
    low = Math.min(low, Number.parseFloat(getComputedStyle(el).fontSize));
  return Number.isFinite(low) ? low : 0;
}

export function headingsInOrder(): boolean {
  const hs = Array.from(pageRoot().querySelectorAll<HTMLElement>("h1,h2,h3,h4,h5,h6")).filter(
    visible,
  );
  if (hs.filter((h) => h.tagName === "H1").length !== 1) return false;
  let prev = 0;
  for (const h of hs) {
    const lv = Number(h.tagName[1]);
    if (prev && lv > prev + 1) return false;
    prev = lv;
  }
  return true;
}

export function linkNames(): { n: number; total: number } {
  const links = Array.from(pageRoot().querySelectorAll<HTMLAnchorElement>("a[href]")).filter(
    visible,
  );
  const named = links.filter(
    (a) =>
      (a.getAttribute("aria-label") ?? a.textContent ?? "").trim() !== "" ||
      a.querySelector("img[alt]:not([alt=''])"),
  );
  return { n: named.length, total: links.length };
}

/**
 * Layout shift since load, for the page's own content: entries whose moved nodes are outside the
 * tool are counted, and entries caused by the visitor's input are not (the same rule as CLS).
 */
export function layoutShift(): Promise<number> {
  return new Promise((resolve) => {
    let sum = 0;
    const handle = (list: PerformanceEntryList) => {
      for (const e of list as unknown as {
        value: number;
        hadRecentInput: boolean;
        sources?: { node?: Node | null }[];
      }[]) {
        if (e.hadRecentInput) continue;
        const nodes = (e.sources ?? []).map((s) => s.node).filter(Boolean) as Node[];
        const inTool =
          nodes.length > 0 &&
          nodes.every((n) => {
            const el = n instanceof Element ? n : n.parentElement;
            return el?.closest(`${TOOL},${CHAT}`);
          });
        if (!inTool) sum += e.value;
      }
    };
    try {
      const po = new PerformanceObserver((l) => handle(l.getEntries()));
      po.observe({ type: "layout-shift", buffered: true });
      // Buffered entries are delivered asynchronously; read them, then stop.
      setTimeout(() => {
        handle(po.takeRecords());
        po.disconnect();
        resolve(sum);
      }, 60);
    } catch {
      resolve(0);
    }
  });
}

export async function runCheck(id: CheckId, expectedLang: string): Promise<CheckResult> {
  switch (id) {
    case "cls": {
      const v = await layoutShift();
      return { id, pass: v < 0.0005, value: v };
    }
    case "contrast": {
      const v = lowestContrast();
      return { id, pass: v >= 4.5, value: v };
    }
    case "size": {
      const v = smallestText();
      return { id, pass: v >= 13, value: v };
    }
    case "headings": {
      const ok = headingsInOrder();
      return { id, pass: ok, value: ok };
    }
    case "links": {
      const v = linkNames();
      return { id, pass: v.n === v.total, value: v };
    }
    case "lang": {
      const lang = document.documentElement.lang;
      return { id, pass: lang === expectedLang, value: lang };
    }
  }
}

export const CHECK_ORDER: CheckId[] = ["cls", "contrast", "size", "headings", "links", "lang"];
