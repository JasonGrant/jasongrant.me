"use client";

import { useLocale } from "@/i18n/context";
import { fill } from "@/i18n/fill";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./ConfigBar.module.css";
import { useConfig } from "./ConfigProvider";
import { applyDepth, wordsAtDepth } from "./depth";
import type { Depth } from "./types";

// A native radio group drawn as a three-stop dial. Each stop says why you would pick it; how
// long that takes differs by page, so only the readout gives a time. The thumb and fill are decorative; the
// radios carry the semantics (contracts/config-bar.md). Choosing a stop opens the page in place.
export function DepthDial() {
  const { config, formatter: f } = useLocale();
  const { state, setDepth } = useConfig();
  const name = useId();
  const [readout, setReadout] = useState("");
  const [interacted, setInteracted] = useState(false);

  const pathname = usePathname();
  const counts = useRef<Partial<Record<Depth, number>>>({});
  const depth = useRef(state.depth);
  depth.current = state.depth;

  const show = (words: number) =>
    setReadout(fill(config.depth.readout, { words: f.number(words), time: f.readingTime(words) }));

  // Counting a study's words takes long enough to drop a frame, and at load it would hold up the
  // moment the page starts to respond. So it waits until the page is idle: this depth first, to
  // fill the readout, then the other two, so a change only looks one up.
  // biome-ignore lint/correctness/useExhaustiveDependencies: a new page has new words
  useEffect(() => {
    counts.current = {};
    let id = 0;
    const later = (run: () => void) => {
      id = window.requestIdleCallback
        ? window.requestIdleCallback(run, { timeout: 2000 })
        : window.setTimeout(run, 400);
    };
    const count = (d: Depth) => {
      counts.current[d] ??= wordsAtDepth(d, f);
      if (d === depth.current) show(counts.current[d] ?? 0);
    };
    later(() => {
      count(depth.current);
      later(() => ([1, 2, 3] as Depth[]).forEach(count));
    });
    return () => (window.cancelIdleCallback ? window.cancelIdleCallback(id) : clearTimeout(id));
  }, [pathname, f, config]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: f is stable per language
  useEffect(() => {
    applyDepth(state.depth, interacted);
    if (!interacted && counts.current[state.depth] === undefined) return;
    counts.current[state.depth] ??= wordsAtDepth(state.depth, f);
    show(counts.current[state.depth] ?? 0);
  }, [state.depth, config, interacted, pathname]);

  return (
    <div className={styles.dialWrap}>
      <fieldset className={styles.dial} data-stop={state.depth}>
        <legend className={styles.srOnly}>{config.rows.depth}</legend>
        {([1, 2, 3] as Depth[]).map((d) => (
          <label key={d} className={styles.dialStop} data-checked={state.depth === d}>
            <input
              type="radio"
              name={name}
              value={d}
              checked={state.depth === d}
              aria-labelledby={`${name}-n${d}`}
              aria-describedby={`${name}-h${d}`}
              onChange={() => {
                setInteracted(true);
                setDepth(d);
              }}
            />
            <span className={styles.node} aria-hidden="true" />
            <span className={styles.stopText}>
              <span id={`${name}-n${d}`}>{config.depth.stops[d - 1]}</span>
              <span id={`${name}-h${d}`} className={styles.stopHint}>
                {config.depth.hints[d - 1]}
              </span>
            </span>
          </label>
        ))}
      </fieldset>
      <p className={styles.readout} aria-live="polite">
        {readout}
      </p>
    </div>
  );
}
