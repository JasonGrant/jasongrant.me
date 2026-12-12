"use client";

import { useLocale } from "@/i18n/context";
import { fill } from "@/i18n/fill";
import { localizedPath } from "@/i18n/paths";
import { useId, useRef, useState } from "react";
import styles from "./InfoPopover.module.css";

// A popover is the prototype's card: the row's name as a kicker, a heading, where I used it, an
// optional gap (no evidence yet), and "Read more" links. Each link is one of two kinds (FR-003,
// FR-004, research R14): a link to a public page, or an unlisted study named with a badge and no
// link. Principle V keeps unlisted studies out of navigation, so they never link.
export type PopoverEntry =
  | { kind: "link"; label: string; href: string; moves?: boolean; local?: boolean }
  | { kind: "unlisted"; label: string };

export type PopoverContent = {
  heading: string;
  where: string;
  gap?: string;
  more: readonly PopoverEntry[];
};

// The card's close button sits this far in from the card's top and right edges, and the card is
// placed so it lands exactly over the info button.
const INSET = 12;

export function InfoPopover({ row, content }: { row: string; content: PopoverContent }) {
  const { config, locale } = useLocale();
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const label = fill(config.info.label, { row });

  // Put the popover's close button exactly over the info button: align the card's close corner
  // with the button's, then move focus to Close (the browser returns it on close).
  const place = () => {
    const b = button.current?.getBoundingClientRect();
    const c = card.current;
    if (!b || !c) return;
    const w = c.offsetWidth;
    const left = Math.max(8, Math.min(b.right + INSET - w, window.innerWidth - w - 8));
    c.style.left = `${left}px`;
    c.style.top = `${Math.max(8, b.top - INSET)}px`;
    c.querySelector<HTMLElement>("[data-close]")?.focus({ preventScroll: true });
  };

  return (
    <>
      <button
        ref={button}
        type="button"
        className={styles.info}
        data-open={open}
        popoverTarget={id}
        aria-label={label}
        aria-expanded={open}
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
          const isOpen = (e.nativeEvent as ToggleEvent).newState === "open";
          setOpen(isOpen);
          if (isOpen) place();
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
        <p className={styles.kicker}>{row}</p>
        <h3 className={styles.heading}>{content.heading}</h3>
        <p className={styles.label}>{config.info.whereLabel}</p>
        <p className={styles.where}>{content.where}</p>
        {content.gap ? (
          <p className={styles.gap}>
            {config.info.gapLabel} {content.gap}
          </p>
        ) : null}
        <p className={styles.label}>{config.info.moreLabel}</p>
        <ul className={styles.more}>
          {content.more.map((e) => (
            <li key={e.label} className={styles.entry}>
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
              <span
                className={styles.badge}
                data-kind={e.kind}
                data-moves={e.kind === "link" && e.moves}
              >
                {e.kind === "link"
                  ? e.moves
                    ? config.info.moves
                    : config.info.public
                  : config.info.unlisted}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
