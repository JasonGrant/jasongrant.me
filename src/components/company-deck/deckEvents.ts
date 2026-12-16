"use client";

import { isOwner, timeBand, viaFromCookies } from "@/lib/decks/eventValues";
import { track } from "@vercel/analytics";
import { type RefObject, useCallback, useEffect, useRef } from "react";

// The deck's reading funnel (feature 012, contracts/events.md), for one page visit, meaning one
// load of the deck's layout:
// - deck_slide {deck, n}: the first time each slide is current;
// - deck_complete {deck, via}: the first time the last slide is current;
// - deck_film {deck, film}: a film's first play, named by its slide;
// - deck_exit {deck, n}: a tagged link to the site is followed (links carry data-deck-exit);
// - deck_time {deck, band}: visible time, once, on leaving.
// Nothing typed is ever sent. While the owner flag is set nothing is sent at all; SiteAnalytics
// drops it too, so either alone keeps Jason's visits out.

const MIN_VISIBLE_MS = 5000;

function send(name: string, data: Record<string, string | number>): void {
  if (isOwner(document.cookie)) return;
  track(name, data);
}

/** Returns the callback for a film's first play. */
export function useDeckEvents({
  rootRef,
  company,
  role,
  index,
  slideIds,
}: {
  rootRef: RefObject<HTMLElement | null>;
  company: string;
  role: string;
  index: number;
  slideIds: string[];
}): (filmName: string) => void {
  const deck = `${company}/${role}`;
  const seen = useRef(new Set<number>());
  const completed = useRef(false);
  const indexRef = useRef(index);
  indexRef.current = index;

  // Slides reached, and the end.
  useEffect(() => {
    if (index < 0 || seen.current.has(index)) return;
    seen.current.add(index);
    send("deck_slide", { deck, n: index + 1 });
    if (index === slideIds.length - 1 && !completed.current) {
      completed.current = true;
      send("deck_complete", { deck, via: viaFromCookies(document.cookie) });
    }
  }, [index, deck, slideIds.length]);

  // Following a link to the site, from a slide or the bar.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target?.closest("a[data-deck-exit]")) return;
      send("deck_exit", { deck, n: indexRef.current + 1 });
    };
    root.addEventListener("click", onClick, true);
    return () => root.removeEventListener("click", onClick, true);
  }, [rootRef, deck]);

  // Visible time, sent once: on the first hide after five visible seconds, or on leaving.
  useEffect(() => {
    let visibleMs = 0;
    let since: number | null = document.visibilityState === "visible" ? performance.now() : null;
    let sent = false;
    const settle = () => {
      if (since !== null) visibleMs += performance.now() - since;
      since = null;
    };
    const finish = () => {
      if (sent) return;
      sent = true;
      send("deck_time", { deck, band: timeBand(visibleMs) });
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        settle();
        if (visibleMs >= MIN_VISIBLE_MS) finish();
      } else if (since === null) {
        since = performance.now();
      }
    };
    const onPageHide = () => {
      settle();
      finish();
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", onPageHide);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onPageHide);
    };
  }, [deck]);

  // A film is named by the slide it's on; it can only play on the slide being shown.
  const ids = useRef(slideIds);
  ids.current = slideIds;
  return useCallback(() => {
    const id = ids.current[indexRef.current];
    if (id) send("deck_film", { deck, film: id });
  }, [deck]);
}
