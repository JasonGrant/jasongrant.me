// Finds the stops for the keyboard and screen-reader simulations from the real page, so the
// simulations show what is actually there (FR-019, research R7). Nothing here is authored per
// page.

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex]:not([tabindex="-1"])';

// The configuration bar, bottom bar and overlay are the tool, not the page.
const TOOL = "[data-config-bar],[data-dock],[data-overlay]";

function shown(el: HTMLElement): boolean {
  if (el.closest("[hidden],[inert]")) return false;
  if (el.closest(TOOL)) return false;
  const cs = getComputedStyle(el);
  if (cs.visibility === "hidden" || cs.display === "none") return false;
  return el.getClientRects().length > 0;
}

/** Everything a keyboard can reach on the page, in the order Tab reaches it. */
export function focusOrder(): HTMLElement[] {
  const root = document.querySelector("[data-chrome-shell]") ?? document.body;
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(shown);
}

export type SrKind =
  | "banner"
  | "navigation"
  | "main"
  | "contentinfo"
  | "heading"
  | "list"
  | "link"
  | "button"
  | "text";

export interface SrStop {
  el: HTMLElement;
  kind: SrKind;
  /** Heading level or list length, when the kind has one. */
  n?: number;
  /** The accessible text for the stop. */
  name: string;
}

const SR_SELECTOR =
  'header,nav,main,footer,[role="banner"],[role="navigation"],[role="main"],[role="contentinfo"],h1,h2,h3,h4,h5,h6,ul,ol,a[href],button,p,dd,time,[role="heading"]';

function textOf(el: HTMLElement): string {
  const label = el.getAttribute("aria-label");
  const t = (label ?? el.textContent ?? "").replace(/\s+/g, " ").trim();
  return t.length > 140 ? `${t.slice(0, 137)}…` : t;
}

function kindOf(el: HTMLElement): { kind: SrKind; n?: number } {
  const role = el.getAttribute("role");
  const tag = el.tagName.toLowerCase();
  if (role === "banner" || tag === "header") return { kind: "banner" };
  if (role === "navigation" || tag === "nav") return { kind: "navigation" };
  if (role === "main" || tag === "main") return { kind: "main" };
  if (role === "contentinfo" || tag === "footer") return { kind: "contentinfo" };
  if (/^h[1-6]$/.test(tag)) return { kind: "heading", n: Number(tag[1]) };
  if (tag === "ul" || tag === "ol")
    return { kind: "list", n: el.querySelectorAll(":scope > li").length };
  if (tag === "a") return { kind: "link" };
  if (tag === "button") return { kind: "button" };
  return { kind: "text" };
}

/** The page as a screen reader gives it: landmarks, headings, lists, links and text, in order. */
export function screenReaderStops(): SrStop[] {
  const root = document.querySelector("[data-page-column]");
  if (!root) return [];
  const out: SrStop[] = [];
  for (const el of Array.from(root.querySelectorAll<HTMLElement>(SR_SELECTOR))) {
    if (!shown(el)) continue;
    const { kind, n } = kindOf(el);
    const name = textOf(el);
    // Text blocks that only wrap a link are read as the link, not twice.
    if (kind === "text" && (!name || el.querySelector("a[href],button"))) continue;
    if ((kind === "link" || kind === "button" || kind === "heading") && !name) continue;
    out.push({ el, kind, n, name });
  }
  return out;
}
