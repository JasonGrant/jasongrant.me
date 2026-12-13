"use client";

import { useLocale } from "@/i18n/context";
import { fill } from "@/i18n/fill";
import { useEffect, useState } from "react";
import { useConfig } from "../ConfigProvider";
import { useSimulation } from "../SimulationProvider";
import type { SrStop } from "../simulations/stops";
import { CVD_KINDS, SIMULATIONS } from "../types";
import styles from "./Panels.module.css";

// The Accessibility tab (contracts/bottom-bar.md): five simulations as a segmented control, the
// "Simulation" label and mode name, one narration sentence, one "What I did" line, and the tools
// the mode needs. There is no Stop button: the tab's X and the row's switch stop it.
export function AccessibilityPanel() {
  const { config } = useLocale();
  const a = config.a11y;
  const { state, setSim, setCvd } = useConfig();
  const sim = state.sim === "off" ? state.lastSim : state.sim;
  const { focusStops, srStops, index, setIndex } = useSimulation();
  const [speech, setSpeech] = useState(false);
  useEffect(() => setSpeech("speechSynthesis" in window), []);

  const total = sim === "kbd" ? focusStops.length : srStops.length;
  const move = (to: number) => {
    if (total === 0) return;
    const i = Math.max(0, Math.min(total - 1, to));
    setIndex(i);
    const el = sim === "kbd" ? focusStops[i] : srStops[i]?.el;
    el?.scrollIntoView({ block: "center", behavior: "smooth" });
  };
  const jump = (kind: SrStop["kind"]) => {
    const at = srStops.findIndex((s, i) => i > index && s.kind === kind);
    if (at >= 0) move(at);
  };

  const stop = srStops[index];
  const caption = stop
    ? [
        stop.kind === "heading"
          ? fill(a.roles.heading, { n: stop.n ?? 1 })
          : stop.kind === "list"
            ? fill(a.roles.list, { n: stop.n ?? 0 })
            : a.roles[stop.kind],
        stop.name,
      ]
        .filter(Boolean)
        .join(": ")
    : a.noStops;

  const speak = () => {
    if (!stop) return;
    const u = new SpeechSynthesisUtterance(caption);
    u.lang = document.documentElement.lang;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  };

  return (
    <div>
      <div className={styles.segments} role="radiogroup" aria-label={a.simulation}>
        {SIMULATIONS.map((id) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={sim === id}
            className={styles.segment}
            onClick={() => setSim(id)}
          >
            {a.modes[id]}
          </button>
        ))}
      </div>
      <p className={styles.label}>
        {a.simulation}: {a.modes[sim]}
      </p>
      <p className={styles.narration}>{a.narration[sim]}</p>
      <p className={styles.did}>
        <strong>{a.whatIDid}.</strong> {a.did[sim]}
      </p>

      {sim === "cvd" ? (
        <div className={styles.tools} role="radiogroup" aria-label={a.cvd.label}>
          {CVD_KINDS.map((k) => (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={state.cvd === k}
              className={styles.btn}
              data-on={state.cvd === k}
              onClick={() => setCvd(k)}
            >
              {a.cvd[k]}
            </button>
          ))}
        </div>
      ) : null}

      {sim === "kbd" ? (
        <div className={styles.tools}>
          <button
            type="button"
            className={styles.btn}
            disabled={index <= 0}
            onClick={() => move(index - 1)}
          >
            {a.previous}
          </button>
          <button
            type="button"
            className={styles.btn}
            disabled={index >= total - 1}
            onClick={() => move(index + 1)}
          >
            {a.next}
          </button>
          <span className={styles.status} aria-live="polite">
            {total > 0 ? fill(a.stopOf, { n: index + 1, total }) : a.noStops}
          </span>
        </div>
      ) : null}

      {sim === "sr" ? (
        <>
          <p className={styles.caption} aria-live="polite">
            <span className={styles.label}>{a.caption}: </span>
            {caption}
          </p>
          <div className={styles.tools}>
            <button
              type="button"
              className={styles.btn}
              disabled={index <= 0}
              onClick={() => move(index - 1)}
            >
              {a.previous}
            </button>
            <button
              type="button"
              className={styles.btn}
              disabled={index >= total - 1}
              onClick={() => move(index + 1)}
            >
              {a.next}
            </button>
            <button type="button" className={styles.btn} onClick={() => jump("heading")}>
              {a.nextHeading}
            </button>
            <button type="button" className={styles.btn} onClick={() => jump("link")}>
              {a.nextLink}
            </button>
            {speech ? (
              <button type="button" className={styles.btn} onClick={speak}>
                {a.speak}
              </button>
            ) : null}
          </div>
        </>
      ) : null}
    </div>
  );
}
