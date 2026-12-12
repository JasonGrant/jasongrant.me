"use client";

import { useLocale } from "@/i18n/context";
import { fill } from "@/i18n/fill";
import { getLocale } from "@/i18n/locales";
import { useAskArmed } from "@/lib/askArmed";
import { useEffect, useId, useRef } from "react";
import styles from "./ConfigBar.module.css";
import { useConfig } from "./ConfigProvider";
import { DepthDial } from "./DepthDial";
import { InfoPopover, type PopoverContent } from "./InfoPopover";
import { THEMES, type Theme } from "./types";

// The right-hand configuration bar (contracts/config-bar.md): 296px, docked from 1100px with
// its width reserved in CSS, an overlay below that. Rows are plain HTML so the server render
// has them; state arrives after hydration.

function Row({
  label,
  id,
  info,
  children,
  second,
  askRow,
  on,
}: {
  on?: boolean;
  label: string;
  id: string;
  info?: React.ReactNode;
  second?: React.ReactNode;
  children?: React.ReactNode;
  askRow?: boolean;
}) {
  return (
    <li className={styles.row} data-on={on} data-config-ask-row={askRow ? "" : undefined}>
      <div className={styles.rowHead}>
        <span id={id} className={styles.rowName}>
          {label}
        </span>
        {children}
        {info}
      </div>
      {second ? <div className={styles.second}>{second}</div> : null}
    </li>
  );
}

function SwitchRow({
  label,
  on,
  onToggle,
  second,
  info,
  askRow,
}: {
  label: string;
  on: boolean;
  onToggle: (on: boolean) => void;
  second: string;
  info: React.ReactNode;
  askRow?: boolean;
}) {
  const id = useId();
  return (
    <Row
      label={label}
      id={id}
      info={info}
      second={<span className={styles.value}>{second}</span>}
      askRow={askRow}
      on={on}
    >
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-labelledby={id}
        className={styles.switch}
        data-on={on}
        onClick={() => onToggle(!on)}
      >
        <span className={styles.knob} aria-hidden="true" />
      </button>
    </Row>
  );
}

// Page, text and accent of each theme, drawn as a three-part chip.
const SWATCH: Record<Theme, readonly [string, string, string]> = {
  dark: ["#15120d", "#ece3cf", "#7fcbcb"],
  light: ["#fbfbfa", "#1b1b1a", "#2b6b6d"],
  contrast: ["#000000", "#ffffff", "#66f0f0"],
};

export function ConfigBar() {
  const { config, locale } = useLocale();
  const cfg = useConfig();
  const { state } = cfg;
  const armed = useAskArmed();
  const trigger = useRef<HTMLButtonElement>(null);
  const themeName = useId();
  const themeLabel = useId();
  const pop = config.popovers as Record<string, PopoverContent>;

  // Escape closes the overlay; focus returns to Configure (contracts/config-bar.md).
  const { hideBar } = cfg;
  useEffect(() => {
    if (!state.overlayOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.querySelector(":popover-open")) {
        hideBar();
        trigger.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [state.overlayOpen, hideBar]);

  const langName = getLocale(locale).native;
  const simName = state.sim === "off" ? config.off : config.a11y.modes[state.sim];

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className={styles.configure}
        onClick={() => cfg.showBar()}
        aria-expanded={state.overlayOpen}
        aria-controls="config-bar"
      >
        {config.configure}
      </button>
      <aside
        id="config-bar"
        className={styles.bar}
        data-config-bar
        data-open={state.overlayOpen}
        aria-label={config.title}
        inert={state.chatOpen ? true : undefined}
      >
        <header className={styles.head}>
          <h2 className={styles.title}>{config.title}</h2>
          <button
            type="button"
            className={styles.hide}
            onClick={() => {
              cfg.hideBar();
              trigger.current?.focus();
            }}
          >
            {config.hide}
          </button>
        </header>
        <p className={styles.intro}>{config.intro}</p>
        <ul className={styles.rows}>
          <li className={styles.row}>
            <div className={styles.rowHead}>
              <span className={styles.rowName}>{config.rows.depth}</span>
              <InfoPopover row={config.rows.depth} content={pop.depth} />
            </div>
            <DepthDial />
          </li>
          <li className={styles.row}>
            <div className={styles.rowHead}>
              <span id={themeLabel} className={styles.rowName}>
                {config.rows.theme}
              </span>
              <InfoPopover row={config.rows.theme} content={pop.theme} />
            </div>
            <fieldset className={styles.themes} aria-labelledby={themeLabel}>
              {THEMES.map((t) => (
                <label key={t} className={styles.theme} data-checked={state.theme === t}>
                  <input
                    type="radio"
                    name={themeName}
                    value={t}
                    checked={state.theme === t}
                    onChange={() => cfg.setTheme(t)}
                  />
                  <span className={styles.radio} aria-hidden="true" />
                  <span>{config.theme[t]}</span>
                  <span className={styles.swatch} aria-hidden="true">
                    {SWATCH[t].map((c) => (
                      <span key={c} style={{ background: c }} />
                    ))}
                  </span>
                </label>
              ))}
            </fieldset>
          </li>
          <SwitchRow
            label={config.rows.language}
            on={state.langOn}
            onToggle={cfg.setLang}
            second={state.langOn ? langName : config.off}
            info={<InfoPopover row={config.rows.language} content={pop.language} />}
          />
          <SwitchRow
            label={config.rows.accessibility}
            on={state.sim !== "off"}
            onToggle={(on) => cfg.setSim(on ? state.lastSim : "off")}
            second={simName}
            info={<InfoPopover row={config.rows.accessibility} content={pop.accessibility} />}
          />
          <SwitchRow
            label={config.rows.inspect}
            on={state.inspect}
            onToggle={cfg.setInspect}
            second={state.inspect ? config.on : config.off}
            info={<InfoPopover row={config.rows.inspect} content={pop.inspect} />}
          />
          <SwitchRow
            label={config.rows.gates}
            on={state.gatesOn}
            onToggle={cfg.setGates}
            second={
              state.gatesOn
                ? state.gatesPass === null
                  ? config.on
                  : fill(config.status.summaryGates, { pass: state.gatesPass, total: 6 })
                : config.off
            }
            info={<InfoPopover row={config.rows.gates} content={pop.gates} />}
          />
          {armed ? (
            <SwitchRow
              askRow
              label={config.rows.ask}
              on={state.askJason}
              onToggle={cfg.setAsk}
              second={state.askJason ? config.on : config.off}
              info={<InfoPopover row={config.rows.ask} content={pop.ask} />}
            />
          ) : null}
        </ul>
      </aside>
    </>
  );
}
