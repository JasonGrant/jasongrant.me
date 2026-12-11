"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useConfig } from "./ConfigProvider";
import { type SrStop, focusOrder, screenReaderStops } from "./simulations/stops";

// Holds the stops and the current position for the keyboard and screen-reader simulations, so
// the overlay and the Accessibility panel share them.
interface SimValue {
  focusStops: HTMLElement[];
  srStops: SrStop[];
  index: number;
  setIndex: (i: number) => void;
}

const Ctx = createContext<SimValue | null>(null);

export function SimulationProvider({ children }: { children: React.ReactNode }) {
  const { state } = useConfig();
  const [focusStops, setFocusStops] = useState<HTMLElement[]>([]);
  const [srStops, setSrStops] = useState<SrStop[]>([]);
  const [index, setIndex] = useState(0);
  const sim = state.sim;

  // Read the page when a simulation that needs its stops starts, and again if the theme or
  // depth change what is on it.
  // biome-ignore lint/correctness/useExhaustiveDependencies: theme and depth re-read the page
  useEffect(() => {
    setIndex(0);
    if (sim === "kbd") setFocusStops(focusOrder());
    else if (sim === "sr") setSrStops(screenReaderStops());
    else {
      setFocusStops([]);
      setSrStops([]);
    }
  }, [sim, state.depth]);

  const value = useMemo(
    () => ({ focusStops, srStops, index, setIndex }),
    [focusStops, srStops, index],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSimulation(): SimValue {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSimulation must be used inside <SimulationProvider>");
  return v;
}
