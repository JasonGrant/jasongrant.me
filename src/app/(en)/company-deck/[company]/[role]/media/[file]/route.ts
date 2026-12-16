import { deckIsLive, requireDeck } from "@/lib/decks/access";
import { fetchMedia, readRegistry } from "@/lib/decks/store";
import { MEDIA_FILE_RE, OPEN_MEDIA_RE, mediaCacheTag } from "@/lib/decks/types";
import { type NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// A deck's image or film (feature 012, research R7). Range requests are passed through, because
// Safari won't play an MP4 without them. Anything refused gets an empty 404, never a redirect.
//
// Two kinds (Jason, 2026-12-16; constitution v2.3.0):
// - Films and GIFs are served for a live deck without an unlock, so the door can load them while
//   the visitor types. Vercel's edge keeps them near the reader (most read from the UK, served
//   from Washington), tagged with the deck, and `retire` deletes that tag. Their names are
//   content hashes, so a cached copy is never stale.
// - Pictures are served only to a browser holding the deck's unlock. The browser keeps them, but
//   no shared cache does.
const MONTH = 30 * 24 * 60 * 60;
const YEAR = 365 * 24 * 60 * 60;

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ company: string; role: string; file: string }> },
) {
  const notFound = () =>
    new NextResponse(null, { status: 404, headers: { "Cache-Control": "no-store" } });
  if (req.headers.get("x-company-deck") !== "1") return notFound();
  const { company, role, file } = await params;
  if (!MEDIA_FILE_RE.test(file)) return notFound();

  const open = OPEN_MEDIA_RE.test(file);
  const allowed = open
    ? // Read fresh: an answer here may be kept at the edge, so a just-retired deck must say so.
      deckIsLive(await readRegistry({ fresh: true }), company, role)
    : (await requireDeck(company, role, req.cookies)).access === "ok";
  if (!allowed) return notFound();

  const media = await fetchMedia(company, role, file, req.headers.get("range"));
  if (!media) return notFound();
  media.headers.set("X-Content-Type-Options", "nosniff");
  if (open) {
    media.headers.set("Cache-Control", `public, max-age=${MONTH}, immutable`);
    media.headers.set("Vercel-CDN-Cache-Control", `max-age=${YEAR}`);
    media.headers.set("Vercel-Cache-Tag", mediaCacheTag(company, role));
  } else {
    media.headers.set("Cache-Control", `private, max-age=${MONTH}, immutable`);
  }
  return new NextResponse(media.body as BodyInit | null, {
    status: media.status,
    headers: media.headers,
  });
}
