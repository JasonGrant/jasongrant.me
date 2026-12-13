"use client";

import classNames from "classnames";
import { useEffect, useRef, useState } from "react";
import { MOTION_EVENT } from "../depthMotion";
import styles from "./Overlay.module.css";

// The one overlay engine (research R7): a layer over the page column, redrawn on resize,
// scroll, DOM change and every state change through requestAnimationFrame. Inspect draws
// component boxes, the keyboard simulation numbers the focus order, and the screen-reader
// simulation outlines the current stop.

export interface OverlayBox {
  key: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Text on the tag, such as a component name or a focus number. */
  tag?: string;
  /** Accessible name of the tag when it is a button. */
  tagLabel?: string;
  tone: "component" | "focus" | "stop";
  selected?: boolean;
  /** Present when the box can be chosen with a pointer or the keyboard. */
  onSelect?: () => void;
}

export function Overlay({
  boxes,
  grid,
  tick,
}: {
  /** Reads the page and returns the boxes in viewport coordinates. */
  boxes: () => OverlayBox[];
  grid?: boolean;
  /** Anything that should force a redraw when it changes. */
  tick?: unknown;
}) {
  const [list, setList] = useState<OverlayBox[]>([]);
  const raf = useRef(0);
  const read = useRef(boxes);
  read.current = boxes;

  // biome-ignore lint/correctness/useExhaustiveDependencies: tick is the redraw trigger
  useEffect(() => {
    const draw = () => {
      raf.current = 0;
      setList(read.current());
    };
    const schedule = () => {
      if (!raf.current) raf.current = requestAnimationFrame(draw);
    };
    schedule();
    // The page glides to a new depth with transforms, which no observer reports: follow it.
    let until = 0;
    const follow = () => {
      schedule();
      if (performance.now() < until) requestAnimationFrame(follow);
    };
    const onMotion = (e: Event) => {
      until = performance.now() + (e as CustomEvent<number>).detail + 50;
      follow();
    };
    document.addEventListener(MOTION_EVENT, onMotion);
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, { passive: true, capture: true });
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true, attributes: true });
    return () => {
      until = 0;
      document.removeEventListener(MOTION_EVENT, onMotion);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule, true);
      mo.disconnect();
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [tick]);

  return (
    <div className={styles.layer} data-overlay>
      {grid ? <div className={styles.grid} aria-hidden="true" /> : null}
      {list.map((b) => (
        <div
          key={b.key}
          className={classNames(styles.box, styles[b.tone], { [styles.selected]: b.selected })}
          style={{ left: b.x, top: b.y, width: b.w, height: b.h }}
        >
          {b.tag ? (
            b.onSelect ? (
              <button
                type="button"
                className={styles.tag}
                aria-label={b.tagLabel}
                onClick={b.onSelect}
              >
                {b.tag}
              </button>
            ) : (
              <span className={styles.tag} aria-hidden="true">
                {b.tag}
              </span>
            )
          ) : null}
        </div>
      ))}
    </div>
  );
}
