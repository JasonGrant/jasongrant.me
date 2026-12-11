"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { useConfig } from "./ConfigProvider";

// The bottom bar, its panels and the simulations are fetched only when something opens them, so
// a page that never opens a tab pays nothing for them (Lighthouse within one point of main, FR-024).
const Dock = dynamic(() => import("./Dock").then((m) => m.Dock), { ssr: false });
const Simulations = dynamic(() => import("./simulations/Simulations").then((m) => m.Simulations), {
  ssr: false,
});

export function LazyTools() {
  const { state } = useConfig();
  const needSim = state.sim !== "off" || state.inspect;
  const open = state.dock.order.length > 0;
  // With no tab the bottom bar is unmounted, so the layout variable goes back to 0 here.
  useEffect(() => {
    if (!open) document.documentElement.style.setProperty("--dock-h", "0px");
  }, [open]);
  return (
    <>
      {needSim ? <Simulations /> : null}
      {open ? <Dock /> : null}
    </>
  );
}
