"use client";

import dynamic from "next/dynamic";
import { useEffect, useLayoutEffect, useState } from "react";
import { useConfig } from "./ConfigProvider";

// The bottom bar, its panels and the simulations are fetched only when something opens them, so
// a page that never opens a tab pays nothing for them (Lighthouse within one point of main, FR-024).
const Dock = dynamic(() => import("./Dock").then((m) => m.Dock), { ssr: false });
const Simulations = dynamic(() => import("./simulations/Simulations").then((m) => m.Simulations), {
  ssr: false,
});

// As long as DOCK_MOTION in BottomBar, which is not imported here because it loads on demand.
const LEAVE_MS = 320;

export function LazyTools() {
  const { state } = useConfig();
  const needSim = state.sim !== "off" || state.inspect;
  const open = state.dock.order.length > 0;
  // The bar stays mounted while it slides away after the last tab closes (320ms, BottomBar).
  const [present, setPresent] = useState(open);
  useEffect(() => {
    if (open) {
      setPresent(true);
      return;
    }
    const t = window.setTimeout(() => setPresent(false), LEAVE_MS);
    return () => window.clearTimeout(t);
  }, [open]);
  // With no tab the layout variable goes back to 0, as the slide starts.
  useLayoutEffect(() => {
    if (!open) document.documentElement.style.setProperty("--dock-h", "0px");
  }, [open]);
  return (
    <>
      {needSim ? <Simulations /> : null}
      {open || present ? <Dock /> : null}
    </>
  );
}
