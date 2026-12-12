"use client";

import { useLocale } from "@/i18n/context";
import { fill } from "@/i18n/fill";
import { useEffect, useRef, useState } from "react";
import { useConfig } from "../ConfigProvider";
import { CHECK_ORDER, type CheckId, type CheckResult, runCheck } from "../gates/checks";
import { type ReleaseStatus, fetchReleaseStatus } from "../gates/releaseStatus";
import styles from "./Gates.module.css";
import panel from "./Panels.module.css";

// The Gates tab (contracts/gates.md): six live checks on this page, run on demand and paced so a
// person can follow them, beside the release gates with the latest CI result. The CI request is
// made only after the tab opens (research R9).
export function GatesPanel() {
  const { config, locale, formatter: f } = useLocale();
  const { setGatesPass } = useConfig();
  const g = config.gates;
  const [results, setResults] = useState<Partial<Record<CheckId, CheckResult>>>({});
  const [at, setAt] = useState(-1); // index being checked; -1 idle
  const [elapsed, setElapsed] = useState<number | null>(null);
  const [release, setRelease] = useState<ReleaseStatus | null | undefined>(undefined);
  const running = at >= 0 && at < CHECK_ORDER.length;
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    const ac = new AbortController();
    void fetchReleaseStatus(ac.signal).then((r) => alive.current && setRelease(r));
    return () => {
      alive.current = false;
      ac.abort();
    };
  }, []);

  const run = async () => {
    if (running) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t0 = performance.now();
    const tally: boolean[] = [];
    setResults({});
    setElapsed(null);
    setGatesPass(null);
    for (let i = 0; i < CHECK_ORDER.length; i++) {
      if (!alive.current) return;
      setAt(i);
      // Steps are paced 380 to 640ms so each one can be followed; the measures are instant.
      const pace = reduce ? 0 : 380 + Math.round(Math.random() * 260);
      const [r] = await Promise.all([
        runCheck(CHECK_ORDER[i], locale),
        new Promise((res) => setTimeout(res, pace)),
      ]);
      if (!alive.current) return;
      tally.push(r.pass);
      setResults((prev) => ({ ...prev, [CHECK_ORDER[i]]: r }));
    }
    setGatesPass(tally.filter(Boolean).length);
    setAt(CHECK_ORDER.length);
    setElapsed((performance.now() - t0) / 1000);
  };

  const show = (r: CheckResult): string => {
    const v = r.value;
    switch (r.id) {
      case "cls":
        return f.number(v as number, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
      case "contrast":
        return `${f.number(v as number, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}:1`;
      case "size":
        return `${f.number(v as number, { maximumFractionDigits: 1 })} px`;
      case "headings":
        return v ? g.yes : g.no;
      case "links": {
        const x = v as { n: number; total: number };
        return fill(g.outOf, { n: f.number(x.n), total: f.number(x.total) });
      }
      case "lang":
        return String(v);
    }
  };

  const done = at === CHECK_ORDER.length;
  const passed = Object.values(results).filter((r) => r?.pass).length;
  const status = running
    ? fill(g.running, { n: f.number(at + 1), total: f.number(CHECK_ORDER.length) })
    : done && elapsed !== null
      ? fill(g.done, {
          pass: f.number(passed),
          total: f.number(CHECK_ORDER.length),
          time: f.unit(Math.round(elapsed * 10) / 10, "second", "short"),
        })
      : g.idle;

  return (
    <div className={styles.cols}>
      <section aria-labelledby="gates-live">
        <h3 id="gates-live" className={styles.h}>
          {g.live}
        </h3>
        <div className={styles.runRow}>
          <button type="button" className={styles.run} onClick={run} disabled={running}>
            {g.run}
          </button>
          <progress
            className={styles.progress}
            max={CHECK_ORDER.length}
            value={Math.max(0, Math.min(at, CHECK_ORDER.length))}
            aria-label={g.live}
          />
        </div>
        <p className={panel.status} aria-live="polite">
          {status}
        </p>
        <ul className={styles.checks}>
          {CHECK_ORDER.map((id, i) => {
            const r = results[id];
            const state = r
              ? r.pass
                ? "pass"
                : "fail"
              : running && at === i
                ? "running"
                : "pending";
            return (
              <li key={id} className={styles.check} data-state={state}>
                <span className={styles.mark} aria-hidden="true">
                  {state === "pass" ? "✓" : state === "fail" ? "✕" : ""}
                </span>
                <span className={styles.label}>
                  <span className={styles.name}>{g.checks[id]}</span>
                  <span className={styles.threshold}>{g.thresholds[id]}</span>
                </span>
                <span className={styles.value}>
                  {r ? show(r) : ""}
                  <span className={panel.srOnly}>
                    {" "}
                    {state === "pass" ? g.pass : state === "fail" ? g.fail : g.pending}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </section>
      <section aria-labelledby="gates-release">
        <h3 id="gates-release" className={styles.h}>
          {g.release}
        </h3>
        <ul className={styles.release}>
          <li>{g.releaseGates.lighthouse}</li>
          <li>{g.releaseGates.axe}</li>
          <li>{g.releaseGates.cls}</li>
        </ul>
        <p className={panel.status}>
          {release === undefined ? (
            ""
          ) : release ? (
            <>
              {g.latest}:{" "}
              {release.conclusion === "success"
                ? g.latestOk
                : release.conclusion === "failure"
                  ? g.latestFail
                  : "—"}
              {" · "}
              {new Intl.DateTimeFormat(f.tag, { dateStyle: "medium" }).format(
                new Date(release.date),
              )}
              {" · "}
              <a href={release.url} target="_blank" rel="noreferrer">
                {g.viewRun}
              </a>
            </>
          ) : (
            g.latestUnavailable
          )}
        </p>
        <p className={panel.note}>{g.note}</p>
        <p className={panel.note}>{g.source}</p>
      </section>
    </div>
  );
}
