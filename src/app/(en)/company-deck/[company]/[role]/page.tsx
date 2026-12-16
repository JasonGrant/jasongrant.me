import { requireDeck } from "@/lib/decks/access";
import { deckHref } from "@/lib/decks/paths";
import { assertRewritten } from "@/lib/decks/rewritten";
import { readManifest } from "@/lib/decks/store";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

// /deck/<company>/<role> → the deck's first slide, for an unlocked visitor. The layout above
// sends everyone else to the door, or shows the retired notice.
export default async function DeckIndexPage({
  params,
}: {
  params: Promise<{ company: string; role: string }>;
}) {
  await assertRewritten();
  const { company, role } = await params;
  const access = await requireDeck(company, role, await cookies());
  if (access.access !== "ok") return null;
  const manifest = await readManifest(company, role, access.deck.version);
  if (!manifest) return null;
  redirect(deckHref(company, role, manifest.slides[0].id));
}
