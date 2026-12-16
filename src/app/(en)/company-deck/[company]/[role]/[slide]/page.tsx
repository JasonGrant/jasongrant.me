import { requireDeck } from "@/lib/decks/access";
import { assertRewritten } from "@/lib/decks/rewritten";
import { readManifest } from "@/lib/decks/store";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

// One slide's address (feature 012). The layout above holds the whole deck and the shell shows the
// slide this address names, so this page renders nothing for a known slide. An unknown slide id
// gets the deck's not-found slide (../not-found.tsx) and a 404.
export default async function SlidePage({
  params,
}: {
  params: Promise<{ company: string; role: string; slide: string }>;
}) {
  await assertRewritten();
  const { company, role, slide } = await params;
  const access = await requireDeck(company, role, await cookies());
  if (access.access !== "ok") return null;
  const manifest = await readManifest(company, role, access.deck.version);
  if (manifest && !manifest.slides.some((s) => s.id === slide)) notFound();
  return null;
}
