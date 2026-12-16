"use client";

import Link from "next/link";
import { type MouseEvent, useEffect, useState } from "react";
import styles from "./DeckBar.module.css";

// The bar under a company deck's stage (feature 012, FR-012; constitution IV, presentation stage
// (f)): the way back to the site, the slide count with previous and next, and full screen.
// Previous and next are links, so they work without JavaScript.
// A control clicked with the mouse lets go of focus, so the arrow keys that follow don't draw a
// focus ring on it. One pressed from the keyboard (detail 0) keeps focus where the visitor put it.
function releaseAfterPointer(event: MouseEvent<HTMLElement>) {
  if (event.detail > 0) event.currentTarget.blur();
}

export function DeckBar({
  company,
  position,
  total,
  title,
  prevHref,
  nextHref,
}: {
  company: string;
  position: number | null;
  total: number;
  title: string | null;
  prevHref: string | null;
  nextHref: string | null;
}) {
  const [canFullscreen, setCanFullscreen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    setCanFullscreen(Boolean(document.fullscreenEnabled));
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFullscreen = (event: MouseEvent<HTMLButtonElement>) => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen().catch(() => {});
    releaseAfterPointer(event);
  };

  const home = `/?utm_source=deck&utm_campaign=${encodeURIComponent(company)}`;

  return (
    <nav className={styles.bar} aria-label="Deck controls">
      <a href={home} className={styles.home} data-deck-exit="">
        Jason Grant · Home
      </a>

      <div className={styles.steps}>
        {prevHref ? (
          <Link
            href={prevHref}
            scroll={false}
            className={styles.step}
            aria-label="Previous slide"
            onClick={releaseAfterPointer}
          >
            ←
          </Link>
        ) : (
          <span className={styles.stepOff} aria-hidden="true">
            ←
          </span>
        )}
        <span className={styles.count} aria-live="polite" aria-atomic="true">
          <span aria-hidden="true">{position ? `${position} / ${total}` : `– / ${total}`}</span>
          <span className={styles.srOnly}>
            {position ? `Slide ${position} of ${total}${title ? `: ${title}` : ""}` : ""}
          </span>
        </span>
        {nextHref ? (
          <Link
            href={nextHref}
            scroll={false}
            className={styles.step}
            aria-label="Next slide"
            onClick={releaseAfterPointer}
          >
            →
          </Link>
        ) : (
          <span className={styles.stepOff} aria-hidden="true">
            →
          </span>
        )}
      </div>

      <div className={styles.end}>
        {canFullscreen ? (
          <button
            type="button"
            className={styles.full}
            onClick={toggleFullscreen}
            aria-pressed={isFullscreen}
          >
            {isFullscreen ? "Exit full screen" : "Full screen"}
          </button>
        ) : null}
      </div>
    </nav>
  );
}
