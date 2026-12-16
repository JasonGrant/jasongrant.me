import { companyState, matchPassphrase } from "@/lib/decks/access";
import {
  TRIES_LIMIT,
  TRIES_WAIT_SECONDS,
  TRIES_WINDOW_SECONDS,
  UNLOCK_DAYS,
  deckCookiePath,
  isThrottled,
  parseVia,
  signTries,
  signUnlock,
  unlockCookieName,
  verifyTries,
} from "@/lib/decks/cookies";
import { deckHref, parseNext } from "@/lib/decks/paths";
import { sendDeckEvent } from "@/lib/decks/serverEvents";
import { readRegistry } from "@/lib/decks/store";
import { type NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// The unlock handler (feature 012, contracts/routes.md). The door's form posts here, with or
// without JavaScript. The passphrase is checked on the server against this company's live decks
// only; on a match the visitor gets an unlock for that one deck. Every answer is a 303, so a
// reload never resubmits. The typed passphrase is never logged, stored or sent anywhere.

function back(req: NextRequest, path: string): NextResponse {
  return NextResponse.redirect(new URL(path, req.nextUrl.origin), 303);
}

type Fields = { get(name: string): FormDataEntryValue | null };

export async function POST(req: NextRequest, { params }: { params: Promise<{ company: string }> }) {
  if (req.headers.get("x-company-deck") !== "1") return new NextResponse(null, { status: 404 });
  const { company } = await params;
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return back(req, `/deck/${encodeURIComponent(company)}`);
  }
  return unlock(req, company, form);
}

// The gates (contracts/gates.md) open slides with Lighthouse, which can follow a link but can't
// post a form, and whose own Cookie header reaches the page but not its pictures. So with the
// fictional fixture only, a link here unlocks the same way the form does. DECK_STORE=fixture is
// refused in production at build time (next.config.mjs); anywhere else this answers 404.
export async function GET(req: NextRequest, { params }: { params: Promise<{ company: string }> }) {
  if (req.headers.get("x-company-deck") !== "1" || process.env.DECK_STORE !== "fixture") {
    return new NextResponse(null, { status: 404 });
  }
  return unlock(req, (await params).company, req.nextUrl.searchParams);
}

async function unlock(req: NextRequest, company: string, form: Fields): Promise<NextResponse> {
  const passphrase = String(form.get("passphrase") ?? "").slice(0, 200);
  const via = parseVia(String(form.get("via") ?? "") || null);
  const nextRaw = String(form.get("next") ?? "") || null;
  const next = parseNext(nextRaw, company);

  const doorWith = (e: string) => {
    const q = new URLSearchParams({ e, via });
    if (next) q.set("next", deckHref(company, next.role, next.slide));
    return `/deck/${encodeURIComponent(company)}?${q.toString()}`;
  };

  const now = Date.now();
  const tries = verifyTries(req.cookies.get("deck_tries")?.value, company, now);
  if (isThrottled(tries, now)) return back(req, doorWith("wait"));

  const registry = await readRegistry();
  const match = matchPassphrase(registry, company, passphrase);
  // The neutral door (an unknown company) and a retired one send nothing.
  const live = companyState(registry, company).state === "live";

  const path = deckCookiePath(company);
  const secure = req.nextUrl.protocol === "https:";

  if (!match) {
    if (live) sendDeckEvent(req, "deck_unlock_failed", { company, via });
    const nowS = Math.floor(now / 1000);
    const fresh = nowS - tries.windowStart > TRIES_WINDOW_SECONDS;
    const updated = fresh ? { count: 1, windowStart: nowS } : { ...tries, count: tries.count + 1 };
    const res = back(req, doorWith(updated.count >= TRIES_LIMIT ? "wait" : "wrong"));
    res.cookies.set("deck_tries", signTries(company, updated), {
      path,
      httpOnly: true,
      secure,
      sameSite: "lax",
      maxAge: TRIES_WINDOW_SECONDS + TRIES_WAIT_SECONDS,
    });
    return res;
  }

  sendDeckEvent(req, "deck_unlock", { deck: `${company}/${match.role}`, via });
  const target =
    next && next.role === match.role
      ? deckHref(company, match.role, next.slide)
      : deckHref(company, match.role);
  const res = back(req, `${target}?u=1`);
  res.cookies.set(unlockCookieName(match.role), signUnlock(company, match.role, match.generation), {
    path,
    httpOnly: true,
    secure,
    sameSite: "lax",
    maxAge: UNLOCK_DAYS * 24 * 60 * 60,
  });
  res.cookies.set("deck_via", via, { path, secure, sameSite: "lax" });
  res.cookies.delete({ name: "deck_tries", path });
  return res;
}
