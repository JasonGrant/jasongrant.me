"use client";

import { useLocale } from "@/i18n/context";
import { fill } from "@/i18n/fill";
import { localizedPath } from "@/i18n/paths";
import { useId, useRef } from "react";
import styles from "./InfoPopover.module.css";

// Each entry is one of three kinds (FR-003, FR-004, research R14): a link to a public page, an
// unlisted study that is named with a badge and no link, or a gap that says there is no
// evidence yet. Principle V keeps unlisted studies out of navigation, so they never link.
export type PopoverEntry =
  | { kind: "link"; label: string; text: string; href: string; moves?: boolean; local?: boolean }
  | { kind: "unlisted"; label: string; text: string }
  | { kind: "gap"; label: string; text: string };

export function InfoPopover({ row, entries }: { row: string; entries: readonly PopoverEntry[] }) {
  const { config, locale } = useLocale();
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const label = fill(config.info.label, { row });

  // Put the popover's close button exactly over the info button: align the card's top-right
  // corner with the button's, then move focus to Close (the browser returns it on close).
  const place = () => {
    const b = button.current?.getBoundingClientRect();
    const c = card.current;
    if (!b || !c) return;
    const w = c.offsetWidth;
    const left = Math.max(8, Math.min(b.right - w, window.innerWidth - w - 8));
    c.style.left = `${left}px`;
    c.style.top = `${Math.max(8, b.top)}px`;
    c.querySelector<HTMLElement>("[data-close]")?.focus({ preventScroll: true });
  };

  return (
    <>
      <button
        ref={button}
        type="button"
        className={styles.info}
        popoverTarget={id}
        aria-label={label}
      >
        <span aria-hidden="true">i</span>
      </button>
      <div
        ref={card}
        id={id}
        className={styles.card}
        popover="auto"
        role="dialog"
        aria-label={label}
        onToggle={(e) => {
          if ((e.nativeEvent as ToggleEvent).newState === "open") place();
        }}
      >
        <button
          type="button"
          className={styles.close}
          data-close
          popoverTarget={id}
          popoverTargetAction="hide"
          aria-label={config.close}
        >
          <span aria-hidden="true">×</span>
        </button>
        <ul className={styles.list}>
          {entries.map((e) => (
            <li key={e.label} className={styles.entry}>
              <span className={styles.entryHead}>
                {e.kind === "link" ? (
                  <a
                    href={e.local ? localizedPath(locale, e.href) : e.href}
                    {...(e.local ? {} : { target: "_blank", rel: "noreferrer" })}
                  >
                    {e.label}
                  </a>
                ) : (
                  <span className={styles.name}>{e.label}</span>
                )}
                <span className={styles.badge} data-kind={e.kind}>
                  {e.kind === "link"
                    ? e.moves
                      ? config.info.moves
                      : config.info.public
                    : e.kind === "unlisted"
                      ? config.info.unlisted
                      : config.info.gap}
                </span>
              </span>
              <span className={styles.text}>{e.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
