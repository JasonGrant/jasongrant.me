"use client";

import { useLocale } from "@/i18n/context";
import { createFormatter } from "@/i18n/format";
import { LOCALES, type LocaleCode } from "@/i18n/locales";
import { localizedPath, splitLocalePath } from "@/i18n/paths";
import classNames from "classnames";
import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useConfig } from "../ConfigProvider";
import styles from "./Panels.module.css";

// The option that was chosen, so the panel can give it focus again once the new language is on
// screen (User Story 2, scenario 2). `quiet` is a pointer choice: focus returns without a ring.
let refocus: { code: LocaleCode; quiet: boolean } | null = null;

// Column widths in px: the widest text in any of the seven languages plus a 24px gap. Fixed, so
// switching the language changes the words and nothing moves.
const WIDTHS = [88, 98, 112, 126, 134, 104, 196, 88, 100];

// The Language tab: a segmented control with English first, then one table with the locales as
// rows and the formats as columns, the page's locale marked (FR-016, contracts/bottom-bar.md).
export function LanguagePanel() {
  const { config, locale } = useLocale();
  const { goLocale, nextLocale } = useConfig();
  const router = useRouter();
  const c = config.language;
  const group = useRef<HTMLDivElement>(null);
  const [quiet, setQuiet] = useState(() => refocus?.quiet ?? false);
  // The choice shows at once; the words follow when the page arrives.
  const shown = nextLocale ?? locale;

  useLayoutEffect(() => {
    if (refocus?.code !== locale) return;
    refocus = null;
    group.current
      ?.querySelector<HTMLElement>(`[data-locale="${locale}"]`)
      ?.focus({ preventScroll: true });
  }, [locale]);

  // Opening this panel is a strong sign of a switch, so the other languages of this page are
  // fetched now and the switch does not wait on the network.
  useEffect(() => {
    const { path } = splitLocalePath(window.location.pathname);
    for (const l of LOCALES) if (l.code !== locale) router.prefetch(localizedPath(l.code, path));
  }, [locale, router]);

  const choose = (code: LocaleCode, byKeyboard: boolean) => {
    if (code === shown) return;
    refocus = { code, quiet: !byKeyboard };
    setQuiet(!byKeyboard);
    goLocale(code);
  };

  const cols = [
    ["number", c.columns.number],
    ["percent", c.columns.percent],
    ["plural", c.columns.plural],
    ["date", c.columns.date],
    ["range", c.columns.range],
    ["list", c.columns.list],
    ["compact", c.columns.compact],
    ["currency", c.columns.currency],
  ] as const;

  return (
    <div className={styles.language}>
      <div
        ref={group}
        className={classNames(styles.segments, quiet && styles.quiet)}
        role="radiogroup"
        aria-label={c.control}
        onKeyDown={() => setQuiet(false)}
      >
        {LOCALES.map((l) => (
          <button
            key={l.code}
            type="button"
            role="radio"
            aria-checked={l.code === shown}
            data-locale={l.code}
            lang={l.code}
            className={styles.segment}
            onClick={(e) => choose(l.code, e.detail === 0)}
          >
            {l.native}
          </button>
        ))}
      </div>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region must be reachable by keyboard */}
      <div className={styles.tableWrap} tabIndex={0} role="region" aria-label={c.tab}>
        <table className={classNames(styles.table, styles.steady)}>
          <caption className={styles.srOnly}>{c.tab}</caption>
          <colgroup>
            {WIDTHS.map((w, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: a fixed list
              <col key={i} style={{ width: w }} />
            ))}
          </colgroup>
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
              const here = l.code === shown;
              return (
                <tr key={l.code} data-here={here}>
                  <th scope="row" lang={l.code} aria-current={here ? "true" : undefined}>
                    {l.native}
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
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
