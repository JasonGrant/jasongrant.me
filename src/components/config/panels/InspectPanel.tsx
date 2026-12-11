"use client";

import { useLocale } from "@/i18n/context";
import { useEffect, useState } from "react";
import { useConfig } from "../ConfigProvider";
import { type Described, describe } from "../inspectTokens";
import styles from "./Panels.module.css";

// The Inspect tab: an empty state until a component is chosen, then its file, props, size, type,
// colour and spacing from computed styles mapped back to token names, refreshed on a theme
// change, with a "Show the grid" checkbox (FR-023).
export function InspectPanel() {
  const { config } = useLocale();
  const t = config.inspect;
  const { state, setGrid } = useConfig();
  const [info, setInfo] = useState<{
    name: string;
    file: string;
    props: string;
    d: Described;
  } | null>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: theme re-reads computed styles
  useEffect(() => {
    if (state.selected === null) return setInfo(null);
    const el = document.querySelectorAll<HTMLElement>("[data-c]")[Number(state.selected)];
    if (!el) return setInfo(null);
    // Wait a frame so a theme change has applied before computed styles are read.
    const id = requestAnimationFrame(() =>
      setInfo({
        name: el.getAttribute("data-c") ?? "",
        file: el.getAttribute("data-file") ?? "",
        props: el.getAttribute("data-props") ?? "",
        d: describe(el),
      }),
    );
    return () => cancelAnimationFrame(id);
  }, [state.selected, state.theme]);

  const tok = (value: string, token: string | null) => (
    <>
      {token ? <code>{token}</code> : null} <span className={styles.status}>{value}</span>
    </>
  );

  return (
    <div>
      {info ? (
        <dl className={styles.facts}>
          <dt>{info.name}</dt>
          <dd />
          <dt>{t.file}</dt>
          <dd>
            <code>{info.file}</code>
          </dd>
          <dt>{t.props}</dt>
          <dd>{info.props ? <code>{info.props}</code> : t.none}</dd>
          <dt>{t.size}</dt>
          <dd>{info.d.size}</dd>
          <dt>{t.type}</dt>
          <dd>
            {tok(info.d.type.value, info.d.type.token)} · {info.d.type.family}
          </dd>
          <dt>{t.color}</dt>
          <dd>
            {tok(info.d.color.text.value, info.d.color.text.token)}
            {info.d.color.background ? (
              <> / {tok(info.d.color.background.value, info.d.color.background.token)}</>
            ) : null}
          </dd>
          <dt>{t.spacing}</dt>
          <dd>
            {info.d.spacing.length === 0
              ? t.none
              : info.d.spacing.map((s) => (
                  <span key={s.side} className={styles.chip}>
                    {s.side} {tok(s.value, s.token)}
                  </span>
                ))}
          </dd>
        </dl>
      ) : (
        <p className={styles.narration}>{t.empty}</p>
      )}
      <label className={styles.check}>
        <input type="checkbox" checked={state.grid} onChange={(e) => setGrid(e.target.checked)} />
        <span>{t.grid}</span>
      </label>
    </div>
  );
}
