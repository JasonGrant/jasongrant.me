"use client";

// Loading a deck's media ahead of the reader (feature 012; Jason, 2026-12-16). One file at a time,
// at low priority, once the browser is idle, into the browser's own cache: the door loads a
// deck's films and GIFs while the visitor types the passphrase, and the deck then loads every
// picture and film in slide order while the first slide is read. A visitor asking to save data,
// or on a 2G connection, loads nothing ahead.

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

/** The visitor asks to save data, or is on 2G: nothing loads ahead, and films wait for a click. */
export function frugal(): boolean {
  const conn = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
  return Boolean(conn?.saveData) || /(^|-)2g$/.test(conn?.effectiveType ?? "");
}

/** Starts loading `urls` in order; returns a function that stops it. */
export function preloadMedia(urls: string[]): () => void {
  const list = [...new Set(urls)];
  if (list.length === 0 || frugal()) return () => {};
  const controller = new AbortController();
  let stopped = false;

  const run = async () => {
    for (const url of list) {
      if (stopped) return;
      try {
        const res = await fetch(url, {
          signal: controller.signal,
          // Not in every browser's types yet; ignored where unsupported.
          ...({ priority: "low" } as RequestInit),
        });
        // Reading the body to its end is what puts the file in the cache.
        if (res.ok) await res.arrayBuffer();
      } catch {
        // Aborted, offline or refused: the slide will ask for it again when shown.
      }
    }
  };

  const idle = window.requestIdleCallback
    ? window.requestIdleCallback(() => void run(), { timeout: 2000 })
    : window.setTimeout(() => void run(), 500);
  return () => {
    stopped = true;
    controller.abort();
    if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
    else window.clearTimeout(idle);
  };
}
