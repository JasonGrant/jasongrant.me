// Values for the company-deck analytics events (feature 012, contracts/events.md). Client-safe and
// import-free, so the browser, the server and scripts/check-decks.mjs share them.

export const OWNER_COOKIE = "jg_owner";

const VIAS = ["cv", "email", "linkedin", "other", "direct"] as const;
export type EventVia = (typeof VIAS)[number];

function cookieValue(cookies: string, name: string): string | null {
  for (const part of cookies.split(";")) {
    const eq = part.indexOf("=");
    if (eq > 0 && part.slice(0, eq).trim() === name) return part.slice(eq + 1).trim();
  }
  return null;
}

/** True while the owner flag is set (contracts/events.md, "Owner flag"). */
export function isOwner(cookies: string): boolean {
  return cookieValue(cookies, OWNER_COOKIE) === "1";
}

/** The channel the visitor arrived by, from the deck_via cookie the unlock set. */
export function viaFromCookies(cookies: string): EventVia {
  const v = cookieValue(cookies, "deck_via");
  return (VIAS as readonly string[]).includes(v ?? "") ? (v as EventVia) : "direct";
}

/** Visible time as one of five bands, never the exact time. */
export function timeBand(ms: number): "lt30s" | "30s-2m" | "2-5m" | "5-15m" | "gt15m" {
  const s = ms / 1000;
  if (s < 30) return "lt30s";
  if (s < 120) return "30s-2m";
  if (s < 300) return "2-5m";
  if (s < 900) return "5-15m";
  return "gt15m";
}
