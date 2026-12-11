"use client";

import { useLocale } from "@/i18n/context";
import { fill } from "@/i18n/fill";
import { getLocale } from "@/i18n/locales";
import { useAskArmed } from "@/lib/askArmed";
import { useEffect, useId, useRef } from "react";
import styles from "./ConfigBar.module.css";
import { useConfig } from "./ConfigProvider";
import { DepthDial } from "./DepthDial";
import { InfoPopover, type PopoverEntry } from "./InfoPopover";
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
}: {
  label: string;
  id: string;
  info?: React.ReactNode;
  second?: React.ReactNode;
  children?: React.ReactNode;
  askRow?: boolean;
}) {
  return (
    <li className={styles.row} data-config-ask-row={askRow ? "" : undefined}>
      <div className={styles.rowHead}>
        <span id={id} className={styles.rowName}>
          {label}
        </span>
        {info}
        {children}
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

const SWATCH: Record<Theme, { bg: string; ink: string }> = {
  dark: { bg: "#15120d", ink: "#ece3cf" },
  light: { bg: "#fbfbfa", ink: "#1b1b1a" },
  contrast: { bg: "#000000", ink: "#ffffff" },
};

export function ConfigBar() {
  const { config, locale } = useLocale();
  const cfg = useConfig();
  const { state } = cfg;
  const armed = useAskArmed();
  const trigger = useRef<HTMLButtonElement>(null);
  const themeName = useId();
  const themeLabel = useId();
  const pop = config.popovers as Record<string, readonly PopoverEntry[]>;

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
              <InfoPopover row={config.rows.depth} entries={pop.depth} />
            </div>
            <DepthDial />
          </li>
          <li className={styles.row}>
            <div className={styles.rowHead}>
              <span id={themeLabel} className={styles.rowName}>
                {config.rows.theme}
              </span>
              <InfoPopover row={config.rows.theme} entries={pop.theme} />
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
                  <span
                    className={styles.swatch}
                    style={{ background: SWATCH[t].bg, color: SWATCH[t].ink }}
                    aria-hidden="true"
                  >
                    Aa
                  </span>
                  <span>{config.theme[t]}</span>
                </label>
              ))}
            </fieldset>
          </li>
          <SwitchRow
            label={config.rows.language}
            on={state.langOn}
            onToggle={cfg.setLang}
            second={state.langOn ? langName : config.off}
            info={<InfoPopover row={config.rows.language} entries={pop.language} />}
          />
          <SwitchRow
            label={config.rows.accessibility}
            on={state.sim !== "off"}
            onToggle={(on) => cfg.setSim(on ? state.lastSim : "off")}
            second={simName}
            info={<InfoPopover row={config.rows.accessibility} entries={pop.accessibility} />}
          />
          <SwitchRow
            label={config.rows.inspect}
            on={state.inspect}
            onToggle={cfg.setInspect}
            second={state.inspect ? config.on : config.off}
            info={<InfoPopover row={config.rows.inspect} entries={pop.inspect} />}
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
            info={<InfoPopover row={config.rows.gates} entries={pop.gates} />}
          />
          {armed ? (
            <SwitchRow
              askRow
              label={config.rows.ask}
              on={state.askJason}
              onToggle={cfg.setAsk}
              second={state.askJason ? config.on : config.off}
              info={<InfoPopover row={config.rows.ask} entries={pop.ask} />}
            />
          ) : null}
        </ul>
      </aside>
    </>
  );
}
