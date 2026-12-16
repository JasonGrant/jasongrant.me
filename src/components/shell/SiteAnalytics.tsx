"use client";

import { isOwner } from "@/lib/decks/eventValues";
import { Analytics, type BeforeSendEvent } from "@vercel/analytics/react";

// Vercel Analytics for every route tree, minus Jason's own visits (feature 012, contracts/
// events.md). While the owner flag is set, no page view or event leaves the browser; the owner
// route's own address is never sent either.
function beforeSend(event: BeforeSendEvent): BeforeSendEvent | null {
  if (isOwner(document.cookie)) return null;
  try {
    if (new URL(event.url).pathname.startsWith("/deck/owner/")) return null;
  } catch {
    return null;
  }
  return event;
}

export function SiteAnalytics() {
  return <Analytics beforeSend={beforeSend} />;
}
