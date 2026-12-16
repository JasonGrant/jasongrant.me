"use client";

import { forgetDeck } from "@/lib/decks/returnLink";
import { useEffect } from "react";

// On a retired notice: drops the site header's Deck link if it points at what was retired
// (src/lib/decks/returnLink.ts). Renders nothing.
export function ForgetDeck({ prefix }: { prefix: string }) {
  useEffect(() => forgetDeck(prefix), [prefix]);
  return null;
}
