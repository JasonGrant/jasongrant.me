"use client";

import { BottomBar } from "./BottomBar";
import { AccessibilityPanel } from "./panels/AccessibilityPanel";
import { GatesPanel } from "./panels/GatesPanel";
import { InspectPanel } from "./panels/InspectPanel";
import { LanguagePanel } from "./panels/LanguagePanel";

// Maps each tab to its panel.
export function Dock() {
  return (
    <BottomBar
      renderPanel={(id) => {
        if (id === "lang") return <LanguagePanel />;
        if (id === "a11y") return <AccessibilityPanel />;
        if (id === "inspect") return <InspectPanel />;
        if (id === "gates") return <GatesPanel />;
        return null;
      }}
    />
  );
}
