"use client";

import { useConfig } from "@/components/config/ConfigProvider";
import { useLocale } from "@/i18n/context";

/** Opens the configuration bar. In the header's row at every width where the bar is not docked
 *  (contracts/header-nav.md); TopBar.module.css decides that before first paint. */
export function ConfigureButton({ className }: { className?: string }) {
  const { config } = useLocale();
  const { state, showBar, configureRef } = useConfig();
  return (
    <button
      ref={configureRef}
      type="button"
      className={className}
      onClick={showBar}
      aria-expanded={state.overlayOpen}
      aria-controls="config-bar"
    >
      {config.configure}
    </button>
  );
}
