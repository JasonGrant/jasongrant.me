"use client";

import { useLocale } from "@/i18n/context";
import { fill } from "@/i18n/fill";
import { useEffect, useId, useState } from "react";
import styles from "./ConfigBar.module.css";
import { useConfig } from "./ConfigProvider";
import { applyDepth, wordsAtDepth } from "./depth";
import type { Depth } from "./types";

// A native radio group drawn as a three-stop dial. The thumb and fill are decorative; the
// radios carry the semantics (contracts/config-bar.md). Choosing a stop opens the page in place.
export function DepthDial() {
  const { config, formatter: f } = useLocale();
  const { state, setDepth } = useConfig();
  const name = useId();
  const [readout, setReadout] = useState("");
  const [interacted, setInteracted] = useState(false);

  // biome-ignore lint/correctness/useExhaustiveDependencies: f is stable per language
  useEffect(() => {
    applyDepth(state.depth, interacted);
    const words = wordsAtDepth(state.depth, f);
    setReadout(fill(config.depth.readout, { words: f.number(words), time: f.readingTime(words) }));
  }, [state.depth, config, interacted]);

  return (
    <div className={styles.dialWrap}>
      <fieldset className={styles.dial} data-stop={state.depth}>
        <legend className={styles.srOnly}>{config.rows.depth}</legend>
        <span className={styles.dialTrack} aria-hidden="true">
          <span className={styles.dialFill} />
          <span className={styles.dialThumb} />
        </span>
        {([1, 2, 3] as Depth[]).map((d) => (
          <label key={d} className={styles.dialStop} data-checked={state.depth === d}>
            <input
              type="radio"
              name={name}
              value={d}
              checked={state.depth === d}
              onChange={() => {
                setInteracted(true);
                setDepth(d);
              }}
            />
            <span>{config.depth.stops[d - 1]}</span>
          </label>
        ))}
      </fieldset>
      <p className={styles.readout} aria-live="polite">
        {readout}
      </p>
    </div>
  );
}
