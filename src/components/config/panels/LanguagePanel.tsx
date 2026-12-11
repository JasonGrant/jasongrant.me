"use client";

import { useLocale } from "@/i18n/context";
import { createFormatter } from "@/i18n/format";
import { LOCALES } from "@/i18n/locales";
import { useEffect, useRef } from "react";
import { KEY_LANG_FOCUS, useConfig } from "../ConfigProvider";
import styles from "./Panels.module.css";

// The Language tab: a segmented control with English first, then one table with the locales as
// rows and the formats as columns, the page's locale marked (FR-016, contracts/bottom-bar.md).
export function LanguagePanel() {
  const { config, locale } = useLocale();
  const { goLocale } = useConfig();
  const c = config.language;
  const group = useRef<HTMLDivElement>(null);

  // After a language change the chosen option takes focus again (User Story 2, scenario 2).
  useEffect(() => {
    try {
      const want = sessionStorage.getItem(KEY_LANG_FOCUS);
      if (want) {
        sessionStorage.removeItem(KEY_LANG_FOCUS);
        group.current?.querySelector<HTMLElement>(`[data-locale="${want}"]`)?.focus();
      }
    } catch {
      // storage unavailable: nothing to restore
    }
  }, []);

  const cols = [
    ["number", c.columns.number],
    ["percent", c.columns.percent],
    ["plural", c.columns.plural],
    ["date", c.columns.date],
    ["range", c.columns.range],
    ["list", c.columns.list],
    ["compact", `${c.columns.compact} (${c.sample})`],
    ["currency", `${c.columns.currency} (${c.sample})`],
    ["compactCurrency", `${c.columns.compactCurrency} (${c.sample})`],
  ] as const;

  return (
    <div className={styles.language}>
      <div ref={group} className={styles.segments} role="radiogroup" aria-label={c.control}>
        {LOCALES.map((l) => (
          <button
            key={l.code}
            type="button"
            role="radio"
            aria-checked={l.code === locale}
            data-locale={l.code}
            lang={l.code}
            className={styles.segment}
            onClick={() => l.code !== locale && goLocale(l.code)}
          >
            {l.native}
          </button>
        ))}
      </div>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region must be reachable by keyboard */}
      <div className={styles.tableWrap} tabIndex={0} role="region" aria-label={c.tab}>
        <table className={styles.table}>
          <caption className={styles.srOnly}>{c.tab}</caption>
          <thead>
            <tr>
              <th scope="col">{c.columns.language}</th>
              {cols.map(([k, label]) => (
                <th key={k} scope="col">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {LOCALES.map((l) => {
              const f = createFormatter(l.code);
              const here = l.code === locale;
              return (
                <tr key={l.code} data-here={here}>
                  <th scope="row" lang={l.code}>
                    {l.native}
                    {here ? <span className={styles.here}>{c.pageLanguage}</span> : null}
                  </th>
                  <td lang={l.code}>{f.number(1234567.89)}</td>
                  <td lang={l.code}>{f.percent(0.256, 1)}</td>
                  <td lang={l.code}>
                    {f.unit(1, "day", "long")} · {f.unit(5, "day", "long")}
                  </td>
                  <td lang={l.code}>{f.date(2026, 5, 19)}</td>
                  <td lang={l.code}>{f.yearRange(2021, 2025, "")}</td>
                  <td lang={l.code}>{f.list(c.listSample)}</td>
                  <td lang={l.code}>{f.compact(1234567)}</td>
                  <td lang={l.code}>{f.currency(1234.5, "USD")}</td>
                  <td lang={l.code}>{f.compactCurrency(1250000, "USD")}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className={styles.note}>{c.samples}</p>
    </div>
  );
}
