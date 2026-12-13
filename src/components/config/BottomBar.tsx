"use client";

import { useLocale } from "@/i18n/context";
import { fill } from "@/i18n/fill";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import styles from "./BottomBar.module.css";
import { useConfig } from "./ConfigProvider";
import type { DockTabId } from "./types";

// The shared bottom bar (contracts/bottom-bar.md): closable ARIA tabs, one panel, height easing,
// and its height published as --dock-h so the Ask Jason input moves with it.

type PanelRender = (id: DockTabId) => React.ReactNode;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Shared with the Ask Jason input's transition in src/components/ask/Bar.module.css. */
export const DOCK_MOTION = { duration: 320, easing: "cubic-bezier(.32,.72,0,1)" } as const;

export function BottomBar({ renderPanel }: { renderPanel: PanelRender }) {
  const { config } = useLocale();
  const cfg = useConfig();
  // With no tab left the bar keeps showing the last one while it slides away (LazyTools).
  const leaving = cfg.state.dock.order.length === 0;
  const lastDock = useRef(cfg.state.dock);
  if (!leaving) lastDock.current = cfg.state.dock;
  const dock = leaving ? lastDock.current : cfg.state.dock;
  const base = useId();
  const root = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const tabRefs = useRef(new Map<DockTabId, HTMLButtonElement>());
  const [shape, setShape] = useState<{ x: number; w: number; top: number; h: number } | null>(null);
  const [rects, setRects] = useState<Record<string, { x: number; w: number }>>({});
  const [instant, setInstant] = useState(true);
  const [hover, setHover] = useState<DockTabId | null>(null);
  const prevFocus = useRef<DockTabId | null>(null);

  const label = (id: DockTabId) =>
    id === "lang"
      ? config.language.tab
      : id === "a11y"
        ? config.a11y.tab
        : id === "inspect"
          ? config.inspect.tab
          : config.gates.tab;

  // Measure the tabs and place the one accent shape under the front tab. Positions come from
  // offsetLeft/offsetWidth (relative to the strip, which scrolls with its content) and only
  // transform and width animate. Re-measures without a transition on first show, resize and
  // after fonts load, so a font swap never animates.
  const measure = useCallback(
    (noAnim: boolean) => {
      const next: Record<string, { x: number; w: number }> = {};
      let front: { x: number; w: number; top: number; h: number } | null = null;
      for (const [id, el] of tabRefs.current) {
        next[id] = { x: el.offsetLeft, w: el.offsetWidth };
        if (id === dock.front) {
          front = {
            x: el.offsetLeft,
            w: el.offsetWidth,
            top: el.offsetTop,
            h: el.offsetHeight + 5,
          };
        }
      }
      setInstant(noAnim);
      setRects(next);
      setShape(front);
    },
    [dock.front],
  );

  const shown = useRef(false);
  useLayoutEffect(() => {
    measure(!shown.current);
    shown.current = dock.order.length > 0;
  }, [measure, dock.order]);

  useEffect(() => {
    const host = strip.current;
    if (!host) return;
    const again = () => measure(true);
    const ro = new ResizeObserver(again);
    ro.observe(host);
    document.fonts?.ready.then(again);
    window.addEventListener("resize", again);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", again);
    };
  }, [measure]);

  // Keep the active tab in view when the row scrolls sideways on narrow screens.
  useEffect(() => {
    if (!dock.front) return;
    tabRefs.current.get(dock.front)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [dock.front]);

  // One motion for the bar and the Ask Jason input (spec 010, ask-jason-toggle.md). The bar's
  // *final* height is published once as --dock-h, and the input's CSS transition (Bar.module.css)
  // has the same duration and curve as the animations here, so the two move as one. Publishing
  // every frame instead would make the input chase a moving target and always arrive late.
  const anim = useRef<Animation | null>(null);
  const lastHeight = useRef<number | null>(null);
  const publish = useCallback((panelHeight: number) => {
    const el = root.current;
    const p = panel.current;
    if (!el || !p) return;
    const head = el.offsetHeight - p.offsetHeight;
    document.documentElement.style.setProperty("--dock-h", `${Math.round(head + panelHeight)}px`);
  }, []);

  // Ease the panel height between tabs and on minimize or expand; continue from the current
  // height if interrupted. Instant under reduced motion.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs when the front tab or minimize changes
  useLayoutEffect(() => {
    const p = panel.current;
    if (!p || leaving) return;
    const from = anim.current ? p.getBoundingClientRect().height : lastHeight.current;
    anim.current?.cancel();
    anim.current = null;
    const to = p.getBoundingClientRect().height;
    publish(to);
    if (from !== null && !reducedMotion() && Math.abs(from - to) > 1) {
      const a = p.animate([{ height: `${from}px` }, { height: `${to}px` }], DOCK_MOTION);
      a.onfinish = () => {
        anim.current = null;
      };
      anim.current = a;
    }
    lastHeight.current = to;
  }, [dock.front, dock.min, dock.order.length, leaving]);

  // The content can change height by itself (a gate run, a resize, another font): follow it.
  useEffect(() => {
    const p = panel.current;
    if (!p) return;
    const ro = new ResizeObserver(() => {
      if (anim.current || !p.isConnected) return;
      lastHeight.current = p.getBoundingClientRect().height;
      publish(lastHeight.current);
    });
    ro.observe(p);
    return () => ro.disconnect();
  }, [publish]);

  // The whole bar slides up when the first tab opens and down when the last one closes. Coming
  // from another language it is already there, so nothing plays, the content's fade included.
  // biome-ignore lint/correctness/useExhaustiveDependencies: `resumed` is fixed for the life of the bar
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    if (cfg.resumed && !leaving) {
      for (const a of el.getAnimations({ subtree: true })) a.finish();
      return;
    }
    if (reducedMotion()) return;
    const frames = [{ transform: "translateY(100%)" }, { transform: "none" }];
    const a = el.animate(leaving ? frames.reverse() : frames, {
      ...DOCK_MOTION,
      fill: leaving ? "forwards" : "none",
    });
    return () => a.cancel();
  }, [leaving]);

  // After a close, focus moves to the new front tab; with none left, to the row's switch.
  useEffect(() => {
    if (prevFocus.current && (leaving || !dock.order.includes(prevFocus.current))) {
      if (!leaving && dock.front) tabRefs.current.get(dock.front)?.focus();
      else document.querySelector<HTMLElement>("[data-config-bar] [role=switch]")?.focus();
    }
    prevFocus.current = null;
  }, [dock.order, dock.front, leaving]);

  if (dock.order.length === 0) return null;

  const close = (id: DockTabId) => {
    prevFocus.current = id;
    cfg.closeTab(id);
  };

  const onKey = (e: React.KeyboardEvent, id: DockTabId) => {
    const i = dock.order.indexOf(id);
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const n =
        dock.order[(i + (e.key === "ArrowRight" ? 1 : -1) + dock.order.length) % dock.order.length];
      cfg.frontTab(n);
      tabRefs.current.get(n)?.focus();
    } else if (e.key === "Delete") {
      e.preventDefault();
      close(id);
    }
  };

  return (
    <section
      ref={root}
      className={styles.dock}
      aria-label={config.dock.tablist}
      data-min={dock.min}
      data-dock
      inert={leaving ? true : undefined}
    >
      <div className={styles.tabRow}>
        <span className={styles.veil} aria-hidden="true" />
        <div ref={strip} className={styles.strip}>
          {shape ? (
            <span
              className={styles.shape}
              aria-hidden="true"
              data-instant={instant}
              style={{
                transform: `translateX(${shape.x}px)`,
                width: `${shape.w}px`,
                top: `${shape.top}px`,
                height: `${shape.h}px`,
              }}
            />
          ) : null}
          {/* Only tabs may sit inside the tablist; the close buttons are siblings laid over
              each tab's reserved right edge (contracts/bottom-bar.md, aria-required-children). */}
          <div className={styles.tablist} role="tablist" aria-label={config.dock.tablist}>
            {dock.order.map((id) => (
              <button
                key={id}
                ref={(el) => {
                  if (el) tabRefs.current.set(id, el);
                  else tabRefs.current.delete(id);
                }}
                type="button"
                role="tab"
                id={`${base}-tab-${id}`}
                aria-selected={dock.front === id}
                aria-controls={`${base}-panel-${id}`}
                tabIndex={dock.front === id ? 0 : -1}
                className={styles.tab}
                data-active={dock.front === id}
                data-hover={hover === id}
                onPointerEnter={() => setHover(id)}
                onPointerLeave={() => setHover(null)}
                onClick={() => cfg.frontTab(id)}
                onKeyDown={(e) => onKey(e, id)}
              >
                {label(id)}
              </button>
            ))}
          </div>
          {dock.order.map((id) => {
            const r = rects[id];
            return r ? (
              <button
                key={id}
                type="button"
                className={styles.x}
                data-active={dock.front === id}
                style={{ left: r.x + r.w - 30 }}
                onPointerEnter={() => setHover(id)}
                onPointerLeave={() => setHover(null)}
                aria-label={fill(config.dock.closeTab, { name: label(id) })}
                onClick={() => close(id)}
              >
                <span aria-hidden="true">×</span>
              </button>
            ) : null;
          })}
        </div>
        <button
          type="button"
          className={styles.minimize}
          aria-expanded={!dock.min}
          onClick={() => cfg.setMin(!dock.min)}
        >
          <span className={styles.minLabel}>
            {dock.min ? config.dock.expand : config.dock.minimize}
          </span>
          <svg
            viewBox="0 0 12 12"
            width="12"
            height="12"
            aria-hidden="true"
            className={styles.chev}
            data-min={dock.min}
          >
            <path
              d="M2 4.5l4 4 4-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      <div className={styles.line} aria-hidden="true" />
      <div
        ref={panel}
        className={styles.panelWrap}
        style={{ height: dock.min ? 0 : undefined }}
        inert={dock.min ? true : undefined}
      >
        {dock.order.map((id) => (
          <div
            key={id}
            id={`${base}-panel-${id}`}
            role="tabpanel"
            aria-labelledby={`${base}-tab-${id}`}
            hidden={dock.front !== id}
            className={styles.panel}
          >
            {dock.front === id ? renderPanel(id) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
