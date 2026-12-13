// How the page moves when the depth changes.
//
// The layout changes once. Everything still on the page is then shifted back to where it was
// and eased to where it belongs with transforms ("first, last, invert, play"), so paragraphs,
// headings and gaps all travel together however the text above them grew. Text that joins fades
// into the space as it opens; text that leaves fades first, and the page closes up after it.
// Nothing animates height, so the browser never lays the page out again mid-flight.
//
// 400ms in all, either way: the limit for motion in the chrome (constitution, Configuration bar (e)).

const EASE = "cubic-bezier(0.4, 0, 0.2, 1)";
// The fade waits until most of the space is open, so text never shows under text still moving.
const OPEN = { move: 400, fadeDelay: 180, fade: 220 };
const CLOSE = { fade: 120, move: 280 };

/** Fired on document with the motion's length in ms, for anything drawn over the page. */
export const MOTION_EVENT = "jg:motion";

type Rects = Map<Element, DOMRect>;

let moving: Animation[] = [];
let fading: Animation[] = [];
let timer = 0;

const column = () => document.querySelector("[data-page-column]");

/** Every element with a changed block somewhere inside it. */
function pathTo(blocks: readonly Element[], root: Element): Set<Element> {
  const path = new Set<Element>([root]);
  for (const b of blocks) {
    for (let p = b.parentElement; p && !path.has(p); p = p.parentElement) path.add(p);
  }
  return path;
}

/** Where things are on screen now, including any motion still playing. */
function measure(path: Set<Element>): Rects {
  const rects: Rects = new Map();
  for (const el of path) {
    rects.set(el, el.getBoundingClientRect());
    for (const c of Array.from(el.children)) rects.set(c, c.getBoundingClientRect());
  }
  return rects;
}

const shown = (r: DOMRect | undefined): r is DOMRect => !!r && (r.height > 0 || r.width > 0);

function play(el: Element, frames: Keyframe[], options: KeyframeAnimationOptions): Animation {
  const a = el.animate(frames, { easing: EASE, ...options });
  moving.push(a);
  return a;
}

/** Keeps what the visitor is looking at in place when the page is scrolled. */
function holdPlace(first: Rects, path: Set<Element>, changed: Set<Element>): void {
  if (window.scrollY < 80) return;
  let anchor: Element | null = null;
  let best = Number.POSITIVE_INFINITY;
  for (const [el, r] of first) {
    if (path.has(el) || changed.has(el) || !shown(r) || r.top < 0 || r.top > best) continue;
    if (r.top < window.innerHeight && el.getClientRects().length > 0) {
      anchor = el;
      best = r.top;
    }
  }
  if (!anchor) return;
  const shift = anchor.getBoundingClientRect().top - best;
  if (Math.abs(shift) > 0.5) window.scrollBy({ top: shift, behavior: "instant" });
}

/** Applies the change, then plays everything from where it was to where it now is. */
function settle(
  blocks: readonly HTMLElement[],
  apply: () => void,
  move: number,
  enter?: { delay: number; duration: number },
): void {
  const root = column();
  if (!root) {
    apply();
    return;
  }
  const html = document.documentElement;
  const changed = new Set<Element>(blocks);
  const path = pathTo(blocks, root);
  const first = measure(path);
  for (const a of [...moving, ...fading]) a.cancel();
  moving = [];
  fading = [];

  html.style.overflowAnchor = "none";
  apply();
  holdPlace(first, path, changed);
  const last = measure(path);
  html.style.overflowAnchor = "";

  const near = (r: DOMRect) => r.bottom > -200 && r.top < window.innerHeight + 200;

  // `carried` is how far the parent has already been shifted, since transforms add up.
  const walk = (el: Element, carried: number): void => {
    const to = last.get(el);
    const from = first.get(el);
    if (!shown(to)) return;
    if (!shown(from)) {
      if (!enter) return;
      for (const r of el.querySelectorAll("[data-reveal]")) r.classList.add("is-in");
      if (el.hasAttribute("data-reveal")) el.classList.add("is-in");
      play(el, [{ opacity: 0 }, { opacity: 1 }], { ...enter, fill: "backwards" });
      return;
    }
    const inline = getComputedStyle(el).display === "inline";
    const shift = inline ? carried : from.top - to.top;
    const own = shift - carried;
    if (!inline && Math.abs(own) > 0.5 && (near(from) || near(to))) {
      play(el, [{ transform: `translateY(${own}px)` }, { transform: "none" }], { duration: move });
    }
    if (!path.has(el)) return;
    const grew = to.height - from.height;
    const css = getComputedStyle(el);
    const drawn =
      Number.parseFloat(css.borderBottomWidth) > 0 || css.backgroundColor !== "rgba(0, 0, 0, 0)";
    if (grew > 0.5 && drawn && el !== root) {
      // A box with an edge or a fill opens downward with its contents.
      const r = css.borderBottomLeftRadius;
      play(
        el,
        [{ clipPath: `inset(0 0 ${grew}px 0 round ${r})` }, { clipPath: `inset(0 round ${r})` }],
        {
          duration: move,
        },
      );
    }
    for (const c of Array.from(el.children)) walk(c, shift);
  };
  for (const c of Array.from(root.children)) walk(c, 0);
  document.dispatchEvent(new CustomEvent(MOTION_EVENT, { detail: move }));
}

/** Drops a close that is still fading; the text comes back from wherever it had got to. */
export function cancelClose(): void {
  window.clearTimeout(timer);
  for (const a of fading) {
    const el = (a.effect as KeyframeEffect | null)?.target;
    if (!el) continue;
    const from = getComputedStyle(el).opacity;
    a.cancel();
    el.animate([{ opacity: from }, { opacity: 1 }], { duration: CLOSE.fade, easing: "ease-out" });
  }
  fading = [];
}

export function openDepth(blocks: readonly HTMLElement[], apply: () => void): void {
  settle(blocks, apply, OPEN.move, { delay: OPEN.fadeDelay, duration: OPEN.fade });
}

export function closeDepth(blocks: readonly HTMLElement[], apply: () => void): void {
  const height = window.innerHeight;
  fading = [];
  for (const el of blocks) {
    const r = el.getBoundingClientRect();
    if (!shown(r) || r.bottom < 0 || r.top > height) continue;
    const from = getComputedStyle(el).opacity;
    fading.push(
      el.animate([{ opacity: from }, { opacity: 0 }], {
        duration: CLOSE.fade,
        easing: "ease-out",
        fill: "forwards",
      }),
    );
  }
  timer = window.setTimeout(
    () => settle(blocks, apply, CLOSE.move),
    fading.length ? CLOSE.fade : 0,
  );
}
