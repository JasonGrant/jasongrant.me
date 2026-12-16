"use client";

import { isOwner } from "@/lib/decks/eventValues";
import { track } from "@vercel/analytics";
import { useEffect, useRef } from "react";

// deck_door {company, via} (feature 012, contracts/events.md): sent once when a live company's
// door is shown. Not after a failed attempt, whose reload would count the same visitor twice.
export function DoorEvent({ company, via }: { company: string; via: string }) {
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current || isOwner(document.cookie)) return;
    sent.current = true;
    track("deck_door", { company, via });
  }, [company, via]);
  return null;
}
