import { type NextRequest, NextResponse } from "next/server";

// Company decks (feature 012, research R1). /deck holds two things:
// - feature 008's presentation deck under /deck/<DECK_SLUG>/…, statically built, passed through
//   untouched;
// - company decks under /deck/<company>/…, rewritten to the internal /company-deck tree, which
//   renders on request.
// This only routes. Every company-deck page and handler checks the visitor's unlock itself.
// /company-deck is never reachable directly.

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ROBOTS = "noindex, nofollow, noarchive, nosnippet, noimageindex";

function deckSlug(): string {
  const value = process.env.DECK_SLUG?.trim();
  return value && SLUG_RE.test(value) ? value : "dev";
}

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (pathname === "/company-deck" || pathname.startsWith("/company-deck/")) {
    return new NextResponse(null, { status: 404 });
  }

  const rest = pathname.slice("/deck".length); // "" or "/…"
  const segments = rest.split("/").filter(Boolean);
  const company = segments[0] ?? "";
  if (!company || company === deckSlug()) return NextResponse.next();

  // Right after an unlock the handler sends the visitor on with ?u=1. If the unlock cookie did
  // not stick, cookies are off: say so on the door instead of looping back to it.
  const role = segments[1];
  if (searchParams.get("u") === "1" && role && SLUG_RE.test(company) && SLUG_RE.test(role)) {
    if (!request.cookies.has(`deck_${role}`)) {
      const door = request.nextUrl.clone();
      door.pathname = `/deck/${company}`;
      door.search = "?e=cookies";
      return NextResponse.redirect(door, 303);
    }
  }

  const url = request.nextUrl.clone();
  url.pathname = `/company-deck${rest}`;
  const headers = new Headers(request.headers);
  headers.set("x-company-deck", "1");
  headers.set("x-company-deck-path", pathname);
  const response = NextResponse.rewrite(url, { request: { headers } });
  response.headers.set("X-Robots-Tag", ROBOTS);
  return response;
}

export const config = {
  matcher: ["/deck/:path*", "/company-deck/:path*"],
};
