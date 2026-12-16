import { requireDeck } from "@/lib/decks/access";
import { fetchMedia } from "@/lib/decks/store";
import { MEDIA_FILE_RE } from "@/lib/decks/types";
import { type NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// A deck's image or film (feature 012, research R7). Served only to a browser holding a valid
// unlock for this live deck; anything else gets an empty 404, never a redirect. Range requests are
// passed through, because Safari won't play an MP4 without them. Never cached on the CDN.
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ company: string; role: string; file: string }> },
) {
  const notFound = () => new NextResponse(null, { status: 404 });
  if (req.headers.get("x-company-deck") !== "1") return notFound();
  const { company, role, file } = await params;
  if (!MEDIA_FILE_RE.test(file)) return notFound();
  const access = await requireDeck(company, role, req.cookies);
  if (access.access !== "ok") return notFound();

  const media = await fetchMedia(company, role, file, req.headers.get("range"));
  if (!media) return notFound();
  media.headers.set("Cache-Control", "private, max-age=3600");
  media.headers.set("X-Content-Type-Options", "nosniff");
  return new NextResponse(media.body as BodyInit | null, {
    status: media.status,
    headers: media.headers,
  });
}
