"use client";

import { useLocale } from "@/i18n/context";
import { fill } from "@/i18n/fill";
import { useEffect } from "react";
import { useConfig } from "../ConfigProvider";
import { useSimulation } from "../SimulationProvider";
import { Overlay, type OverlayBox } from "../overlay/Overlay";
import { ColorVisionFilters, useColorVision } from "./colorVision";
import { useZoom } from "./zoom";

// Mounts whichever simulation is running. Each one leaves the page exactly as it was when it
// stops: filters, attributes and overlays are removed in the effect cleanups.
export function Simulations() {
  const { state, select } = useConfig();
  const { config } = useLocale();
  const { focusStops, srStops, index } = useSimulation();
  const sim = state.sim;

  useColorVision(sim === "cvd", state.cvd);
  useZoom(sim === "zoom");

  // The screen-reader simulation dims the page so the current stop stands out.
  useEffect(() => {
    if (sim !== "sr") return;
    const html = document.documentElement;
    html.setAttribute("data-sim-sr", "");
    return () => html.removeAttribute("data-sim-sr");
  }, [sim]);

  const keyboardBoxes = (): OverlayBox[] =>
    focusStops.map((el, i) => {
      const r = el.getBoundingClientRect();
      return {
        key: `k${i}`,
        x: r.left - 2,
        y: r.top - 2,
        w: r.width + 4,
        h: r.height + 4,
        tag: String(i + 1),
        tone: "focus",
        selected: i === index,
      };
    });

  const srBoxes = (): OverlayBox[] => {
    const s = srStops[index];
    if (!s) return [];
    const r = s.el.getBoundingClientRect();
    return [
      { key: "sr", x: r.left - 3, y: r.top - 3, w: r.width + 6, h: r.height + 6, tone: "stop" },
    ];
  };

  // Inspect: a dashed box and a name tag on every inspectable component; choosing a tag selects it.
  const inspectBoxes = (): OverlayBox[] =>
    Array.from(document.querySelectorAll<HTMLElement>("[data-c]"))
      .map((el, i) => ({ el, i }))
      .filter(
        ({ el }) => el.getClientRects().length > 0 && !el.closest("[data-config-bar],[data-dock]"),
      )
      .map(({ el, i }) => {
        const r = el.getBoundingClientRect();
        const name = el.getAttribute("data-c") ?? "";
        return {
          key: `c${i}`,
          x: r.left,
          y: r.top,
          w: r.width,
          h: r.height,
          tag: name,
          tagLabel: fill(config.inspect.tagFor, { name }),
          tone: "component" as const,
          selected: state.selected === String(i),
          onSelect: () => select(String(i)),
        };
      });

  return (
    <>
      <ColorVisionFilters />
      {state.inspect ? (
        <Overlay
          boxes={inspectBoxes}
          grid={state.grid}
          tick={`${state.selected}:${state.depth}:${state.theme}`}
        />
      ) : null}
      {sim === "kbd" ? (
        <Overlay boxes={keyboardBoxes} tick={`${index}:${focusStops.length}`} />
      ) : null}
      {sim === "sr" ? <Overlay boxes={srBoxes} tick={`${index}:${srStops.length}`} /> : null}
    </>
  );
}
