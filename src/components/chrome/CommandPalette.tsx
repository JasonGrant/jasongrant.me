"use client";

import { CMDK_OPEN_EVENT, useGlobalCmdK } from "@/lib/keyboard";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";

const load = () => import("./PaletteDialog").then((m) => m.PaletteDialog);
const PaletteDialog = dynamic(load, { ssr: false });

/**
 * Opens the command palette from the keyboard, the portrait or the ⌘K button. Its window, its list
 * and its styles are fetched once the page is idle, so they never compete with the page itself.
 */
export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false);
  const trigger = useRef<Element | null>(null);

  useEffect(() => {
    if (!("requestIdleCallback" in window)) {
      const t = setTimeout(load, 2500);
      return () => clearTimeout(t);
    }
    let id = 0;
    const later = () => {
      id = window.requestIdleCallback(() => void load());
    };
    if (document.readyState === "complete") later();
    else window.addEventListener("load", later, { once: true });
    return () => {
      window.removeEventListener("load", later);
      window.cancelIdleCallback(id);
    };
  }, []);

  useEffect(() => {
    if (open) setUsed(true);
    else if (trigger.current instanceof HTMLElement) {
      trigger.current.focus();
      trigger.current = null;
    }
  }, [open]);

  useGlobalCmdK(useCallback(() => setOpen((v) => !v), []));
  useEffect(() => {
    const onOpen = () => {
      trigger.current = document.activeElement;
      setOpen(true);
    };
    window.addEventListener(CMDK_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(CMDK_OPEN_EVENT, onOpen);
  }, []);

  const close = useCallback(() => setOpen(false), []);
  return open || used ? <PaletteDialog open={open} onClose={close} /> : null;
}
