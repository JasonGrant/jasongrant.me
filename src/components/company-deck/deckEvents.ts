"use client";

import { isOwner, timeBand, viaFromCookies } from "@/lib/decks/eventValues";
import { track } from "@vercel/analytics";
import { type RefObject, useCallback, useEffect, useMemo, useRef } from "react";

// The deck's reading funnel (feature 012, contracts/events.md), for one page visit, meaning one
// load of the deck's layout:
// - deck_slide {deck, n}: the first time each slide is current, or, stacked on a phone, at least
//   half visible (the shell's observer reports those through `slideSeen`);
// - deck_complete {deck, via}: the first time the last slide is;
// - deck_film {deck, film}: a film's first play, named by its slide (by itself or on a click);
// - deck_sound {deck, film}: the deck's sound first turned on, named by the film's slide;
// - deck_exit {deck, n}: a tagged link to the site is followed (links carry data-deck-exit);
// - deck_time {deck, band}: visible time, once, on leaving.
// Nothing typed is ever sent. While the owner flag is set nothing is sent at all; SiteAnalytics
// drops it too, so either alone keeps Jason's visits out.

const MIN_VISIBLE_MS = 5000;

function send(name: string, data: Record<string, string | number>): void {
  if (isOwner(document.cookie)) return;
  track(name, data);
}

export interface DeckEvents {
  /** A slide was seen: current on the stage, or half visible in the stack. Counted once. */
  slideSeen: (index: number) => void;
  /** A film's first play; `film` is the video, which names its slide. */
  filmPlayed: (name: string, film: Element) => void;
  /** The deck's sound turned on for the first time, from the film `film`. */
  soundOn: (name: string, film: Element) => void;
}

/** `index` is the slide being read: the current one, or in the stack the top one in view. */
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
}): DeckEvents {
  const deck = `${company}/${role}`;
  const seen = useRef(new Set<number>());
  const completed = useRef(false);
  const indexRef = useRef(index);
  indexRef.current = index;
  const total = slideIds.length;

  const slideSeen = useCallback(
    (i: number) => {
      if (i < 0 || i >= total || seen.current.has(i)) return;
      seen.current.add(i);
      send("deck_slide", { deck, n: i + 1 });
      if (i === total - 1 && !completed.current) {
        completed.current = true;
        send("deck_complete", { deck, via: viaFromCookies(document.cookie) });
      }
    },
    [deck, total],
  );

  // Slides reached, and the end.
  useEffect(() => {
    slideSeen(index);
  }, [index, slideSeen]);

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

  // A film is named by the slide it's on.
  const ids = useRef(slideIds);
  ids.current = slideIds;
  const slideOf = useCallback((film: Element) => {
    const holder = film.closest<HTMLElement>("[data-slide-index]");
    return ids.current[Number(holder?.dataset.slideIndex ?? indexRef.current)];
  }, []);
  const filmPlayed = useCallback(
    (_name: string, film: Element) => {
      const id = slideOf(film);
      if (id) send("deck_film", { deck, film: id });
    },
    [deck, slideOf],
  );
  const soundOn = useCallback(
    (_name: string, film: Element) => {
      const id = slideOf(film);
      if (id) send("deck_sound", { deck, film: id });
    },
    [deck, slideOf],
  );

  return useMemo(() => ({ slideSeen, filmPlayed, soundOn }), [slideSeen, filmPlayed, soundOn]);
}
