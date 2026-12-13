"use client";

import { useLayoutEffect, useState } from "react";

// Moving between languages replaces <html> in place: React clears its attributes and sets the
// new tree's `lang` and font classes. Everything scripts have put there (theme, depth, the
// hidden bar, --dock-h) would be lost for a frame, and the pre-paint script does not run again.
// So the outgoing tree saves them here and the incoming one puts them back before it paints.

interface Saved {
  lang: string;
  attrs: [string, string][];
  classes: string[];
}

let saved: Saved | null = null;
let loaded = false;

/** True once a page has hydrated: anything mounted later arrived without a page load. */
export function arrivedInPlace(): boolean {
  return loaded;
}

const STATE_CLASSES = ["js", "js-reveals"];

export function HtmlCarry() {
  useLayoutEffect(() => {
    const html = document.documentElement;
    if (saved) {
      for (const [name, value] of saved.attrs) html.setAttribute(name, value);
      html.classList.add(...saved.classes);
      // The page has already been revealed in the other language, so it does not animate in again.
      if (saved.lang !== html.lang) {
        for (const el of document.querySelectorAll("[data-reveal]")) el.classList.add("is-in");
      }
    }
    loaded = true;
    return () => {
      // Already cleared (React's double mount in development): the last copy still holds.
      if (!html.lang) return;
      saved = {
        lang: html.lang,
        attrs: Array.from(html.attributes)
          .filter((a) => a.name !== "lang" && a.name !== "class")
          .map((a) => [a.name, a.value]),
        classes: STATE_CLASSES.filter((c) => html.classList.contains(c)),
      };
    };
  }, []);
  return null;
}

/** Scripts that only make sense in a page's HTML; React never runs a script it inserts later. */
export function FirstLoadOnly({ children }: { children: React.ReactNode }) {
  const [skip] = useState(arrivedInPlace);
  return skip ? null : children;
}
