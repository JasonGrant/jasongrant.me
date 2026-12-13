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

  // Counting a study's words takes long enough to drop a frame, so all three counts are taken
  // once the page is idle and a change only looks one up.
  // biome-ignore lint/correctness/useExhaustiveDependencies: a new page has new words
  useEffect(() => {
    counts.current = {};
    const count = () => {
      for (const d of [1, 2, 3] as Depth[]) counts.current[d] ??= wordsAtDepth(d, f);
    };
    if (!("requestIdleCallback" in window)) {
      const t = setTimeout(count, 600);
      return () => clearTimeout(t);
    }
    const id = window.requestIdleCallback(count, { timeout: 3000 });
    return () => window.cancelIdleCallback(id);
  }, [pathname, f]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: f is stable per language
  useEffect(() => {
    applyDepth(state.depth, interacted);
    counts.current[state.depth] ??= wordsAtDepth(state.depth, f);
    const words = counts.current[state.depth] ?? 0;
    setReadout(fill(config.depth.readout, { words: f.number(words), time: f.readingTime(words) }));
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
