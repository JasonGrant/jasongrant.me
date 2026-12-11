"use client";

import { useLocale } from "@/i18n/context";
import { fill } from "@/i18n/fill";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import styles from "./BottomBar.module.css";
import { useConfig } from "./ConfigProvider";
import type { DockTabId } from "./types";

// The shared bottom bar (contracts/bottom-bar.md): closable ARIA tabs, one panel, height easing,
// and its height published as --dock-h so the Ask Jason input rides above it.

type PanelRender = (id: DockTabId) => React.ReactNode;

const REDUCED = "(prefers-reduced-motion: reduce)";

export function BottomBar({ renderPanel }: { renderPanel: PanelRender }) {
  const { config } = useLocale();
  const cfg = useConfig();
  const { dock } = cfg.state;
  const base = useId();
  const root = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const tabRefs = useRef(new Map<DockTabId, HTMLButtonElement>());
  const [shape, setShape] = useState<{ x: number; w: number } | null>(null);
  const [rects, setRects] = useState<Record<string, { x: number; w: number }>>({});
  const prevFocus = useRef<DockTabId | null>(null);

  const label = (id: DockTabId) =>
    id === "lang"
      ? config.language.tab
      : id === "a11y"
        ? config.a11y.tab
        : id === "inspect"
          ? config.inspect.tab
          : config.gates.tab;

  // Slide the active shape under the front tab (transform and width, 220ms).
  // biome-ignore lint/correctness/useExhaustiveDependencies: dock.order re-measures when tabs change
  useLayoutEffect(() => {
    const host = strip.current;
    if (!host) return;
    const s = host.getBoundingClientRect();
    const next: Record<string, { x: number; w: number }> = {};
    for (const [id, el] of tabRefs.current) {
      const r = el.getBoundingClientRect();
      next[id] = { x: r.left - s.left + host.scrollLeft, w: r.width };
    }
    setRects(next);
    setShape(dock.front ? (next[dock.front] ?? null) : null);
  }, [dock.front, dock.order]);

  // Keep the active tab in view when the row scrolls sideways on narrow screens.
  useEffect(() => {
    if (!dock.front) return;
    tabRefs.current.get(dock.front)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [dock.front]);

  // Publish the bar's height as --dock-h, following the height easing; 0 with no tabs.
  // biome-ignore lint/correctness/useExhaustiveDependencies: min and front change the height
  useEffect(() => {
    const html = document.documentElement;
    const el = root.current;
    if (!el || dock.order.length === 0) {
      html.style.setProperty("--dock-h", "0px");
      return;
    }
    let raf = 0;
    const publish = () => {
      html.style.setProperty("--dock-h", `${Math.round(el.getBoundingClientRect().height)}px`);
    };
    const ro = new ResizeObserver(publish);
    ro.observe(el);
    publish();
    // While the height animates, ResizeObserver reports each frame; also poll once per frame
    // for the first 400ms so the Ask Jason input rides with the same easing.
    const t0 = performance.now();
    const tick = () => {
      publish();
      if (performance.now() - t0 < 400) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [dock.order.length, dock.min, dock.front]);

  // Ease the panel height between tabs and on minimize or expand; continue from the current
  // height if interrupted. Instant under reduced motion.
  const lastHeight = useRef<number | null>(null);
  const anim = useRef<Animation | null>(null);
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs when the front tab or minimize changes
  useLayoutEffect(() => {
    const p = panel.current;
    if (!p) return;
    const reduce = window.matchMedia(REDUCED).matches;
    const from = anim.current ? p.getBoundingClientRect().height : lastHeight.current;
    anim.current?.cancel();
    const to = dock.min ? 0 : p.scrollHeight;
    if (from !== null && !reduce && Math.abs(from - to) > 1) {
      anim.current = p.animate([{ height: `${from}px` }, { height: `${to}px` }], {
        duration: 320,
        easing: "ease",
      });
      anim.current.onfinish = () => {
        anim.current = null;
      };
    }
    lastHeight.current = to;
  }, [dock.front, dock.min, dock.order.length]);

  // After a close, focus moves to the new front tab; with none left, to the row's switch.
  useEffect(() => {
    if (prevFocus.current && !dock.order.includes(prevFocus.current)) {
      if (dock.front) tabRefs.current.get(dock.front)?.focus();
      else document.querySelector<HTMLElement>("[data-config-bar] [role=switch]")?.focus();
    }
    prevFocus.current = null;
  }, [dock.order, dock.front]);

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
    >
      <div className={styles.tabRow}>
        <div ref={strip} className={styles.strip}>
          {shape ? (
            <span
              className={styles.shape}
              aria-hidden="true"
              style={{ transform: `translateX(${shape.x}px)`, width: `${shape.w}px` }}
            >
              <svg className={styles.footL} viewBox="0 0 8 8" aria-hidden="true">
                <path d="M0 8h8V0C8 4.4 4.4 8 0 8z" />
              </svg>
              <svg className={styles.footR} viewBox="0 0 8 8" aria-hidden="true">
                <path d="M8 8H0V0c0 4.4 3.6 8 8 8z" />
              </svg>
            </span>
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
