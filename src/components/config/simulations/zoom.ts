"use client";

import { useEffect } from "react";

// 200% zoom on the page column (FR-020). CSS `zoom: 2` on the column with its measure halved,
// so it wraps as a 200%-zoomed page would; the rule is in globals.css under html[data-sim-zoom].
// Checked in Chrome here; Safari and Firefox are on the T044 manual list.
export function useZoom(active: boolean): void {
  useEffect(() => {
    if (!active) return;
    const html = document.documentElement;
    html.setAttribute("data-sim-zoom", "");
    return () => html.removeAttribute("data-sim-zoom");
  }, [active]);
}
