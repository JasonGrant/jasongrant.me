import { track } from "@vercel/analytics/server";
import { type NextRequest, after } from "next/server";
import { OWNER_COOKIE } from "./eventValues";

// Server-side company-deck events (feature 012, contracts/events.md): deck_unlock and
// deck_unlock_failed, sent by the unlock handler. Sent after the response, so analytics can
// neither slow nor change it. Skipped while the owner flag is set.
//
// Off Vercel there is nowhere to send them. With DECK_EVENTS_LOG=1 they're printed instead, for a
// local walk-through; the values are a company, a role and a channel, never anything typed.
export function sendDeckEvent(
  req: NextRequest,
  name: "deck_unlock" | "deck_unlock_failed",
  data: Record<string, string>,
): void {
  if (req.cookies.get(OWNER_COOKIE)?.value === "1") return;
  if (!process.env.VERCEL) {
    if (process.env.DECK_EVENTS_LOG === "1")
      console.log(`[deck-event] ${name} ${JSON.stringify(data)}`);
    return;
  }
  const headers = req.headers;
  after(async () => {
    try {
      await track(name, data, { headers });
    } catch {
      // Analytics is never allowed to fail an unlock.
    }
  });
}
