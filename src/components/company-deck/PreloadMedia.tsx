"use client";

import { useEffect } from "react";
import { preloadMedia } from "./mediaPreload";

// On the door: loads a deck's films and GIFs while the visitor types (see mediaPreload.ts).
export function PreloadMedia({ urls }: { urls: string[] }) {
  const key = urls.join("\n");
  // biome-ignore lint/correctness/useExhaustiveDependencies: keyed on the list's contents, not its identity
  useEffect(() => preloadMedia(urls), [key]);
  return null;
}
