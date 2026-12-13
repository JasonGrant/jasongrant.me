"use client";

import { useLocale } from "@/i18n/context";
import { fill } from "@/i18n/fill";
import { localizedPath } from "@/i18n/paths";
import { useEffect, useId, useRef, useState } from "react";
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

// The card's close button sits this far in from the card's outer top and right edges (an 11px
// offset plus the 1px border, InfoPopover.module.css), and the card is placed so it lands
// exactly over the info button.
const INSET = 12;
/** The least space kept between the card and the window's edges. */
const EDGE = 8;

export function InfoPopover({ row, content }: { row: string; content: PopoverContent }) {
  const { config, locale } = useLocale();
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const label = fill(config.info.label, { row });

  // Put the popover's close button exactly over the info button. Only when that would push the
  // card past the window's edge does it shift, by just enough to stay inside.
  const place = () => {
    const b = button.current?.getBoundingClientRect();
    const c = card.current;
    if (!b || !c) return;
    const fit = (want: number, size: number, room: number) =>
      Math.max(EDGE, Math.min(want, room - size - EDGE));
    c.style.left = `${fit(b.right + INSET - c.offsetWidth, c.offsetWidth, window.innerWidth)}px`;
    c.style.top = `${fit(b.top - INSET, c.offsetHeight, window.innerHeight)}px`;
    c.dataset.placed = "";
  };

  // Stay with the button if the window resizes or the bar scrolls under an open card.
  // biome-ignore lint/correctness/useExhaustiveDependencies: place only reads refs
  useEffect(() => {
    if (!open) return;
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open]);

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
          if (!isOpen) {
            delete card.current?.dataset.placed;
            return;
          }
          place();
          // Focus moves to Close; the browser returns it to the info button on close.
          card.current?.querySelector<HTMLElement>("[data-close]")?.focus({ preventScroll: true });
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
