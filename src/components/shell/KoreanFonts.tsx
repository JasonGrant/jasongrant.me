"use client";

import { useEffect, useLayoutEffect } from "react";
import { arrivedInPlace } from "./HtmlCarry";
import { KO_FONTS_VERSION, KO_FONT_FILES } from "./koFontFiles";

// Warms the Korean web fonts after the page has loaded, so they are in the browser cache for the
// next page view (FR-017, research R4). The first view uses the system Korean fonts and pays
// nothing for the web fonts; later views switch to them before first paint (the pre-paint rule in
// src/app/ko/layout.tsx), with the files coming from cache. Nothing changes after load, so there
// is no layout shift.
export function KoreanFonts() {
  // Arriving from another language runs no pre-paint script, so this does its job: web fonts only
  // when every file is already loaded.
  useLayoutEffect(() => {
    try {
      const faces = [...document.fonts].filter((f) => f.family.includes("KR Web"));
      const ready = faces.length > 0 && faces.every((f) => f.status === "loaded");
      if (arrivedInPlace() && ready) document.documentElement.classList.add("ko-fonts");
    } catch {
      // storage unavailable: the system fonts keep working
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      try {
        await Promise.all(
          KO_FONT_FILES.map((f) =>
            fetch(f, { cache: "force-cache", priority: "low" } as RequestInit),
          ),
        );
        if (!cancelled) localStorage.setItem("jg.kofonts", KO_FONTS_VERSION);
      } catch {
        // offline or blocked: the system fonts keep working
      }
    };
    const start = () => {
      if ("requestIdleCallback" in window) window.requestIdleCallback(run);
      else setTimeout(run, 1500);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", start);
    };
  }, []);
  return null;
}
