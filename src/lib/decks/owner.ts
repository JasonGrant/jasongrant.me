import { createHash, timingSafeEqual } from "node:crypto";
import { type NextRequest, NextResponse } from "next/server";
import { OWNER_COOKIE } from "./eventValues";

// The owner flag (feature 012, contracts/routes.md and events.md). Jason opens
// /deck/owner/<DECK_OWNER_SECRET> once in each browser he uses, and his visits stop counting;
// /deck/owner/<secret>/off undoes it. The flag grants nothing: it only keeps analytics quiet. Any
// other address answers an empty 404, the same as a path that doesn't exist.

function secretMatches(given: string): boolean {
  const expected = process.env.DECK_OWNER_SECRET ?? "";
  if (expected.length < 24 || !given) return false;
  // Hash both so the comparison takes the same time whatever the lengths.
  const a = createHash("sha256").update(given).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

export function ownerResponse(req: NextRequest, secret: string, on: boolean): NextResponse {
  if (req.headers.get("x-company-deck") !== "1" || !secretMatches(secret)) {
    return new NextResponse(null, { status: 404, headers: { "Cache-Control": "no-store" } });
  }
  const res = NextResponse.redirect(new URL("/", req.nextUrl.origin), 303);
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("Referrer-Policy", "no-referrer");
  if (on) {
    res.cookies.set(OWNER_COOKIE, "1", {
      path: "/",
      maxAge: 365 * 24 * 60 * 60,
      secure: req.nextUrl.protocol === "https:",
      sameSite: "lax",
      httpOnly: false, // read by the browser, which drops its own events while it's set
    });
  } else {
    res.cookies.delete({ name: OWNER_COOKIE, path: "/" });
  }
  return res;
}
