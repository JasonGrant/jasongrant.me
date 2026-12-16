import { Door, type DoorError } from "@/components/company-deck/Door";
import { Retired } from "@/components/company-deck/Retired";
import { companyState, unlockedDecks } from "@/lib/decks/access";
import { parseVia } from "@/lib/decks/cookies";
import { deckHref, firstString, parseNext } from "@/lib/decks/paths";
import { assertRewritten } from "@/lib/decks/rewritten";
import { readRegistry } from "@/lib/decks/store";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

// The company door (feature 012, contracts/routes.md): the address printed on the CV.
export default async function DoorPage({
  params,
  searchParams,
}: {
  params: Promise<{ company: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await assertRewritten();
  const { company } = await params;
  const sp = await searchParams;
  const via = parseVia(firstString(sp.via));
  const e = firstString(sp.e);
  const error: DoorError = e === "wrong" || e === "wait" || e === "cookies" ? e : null;
  const nextRaw = firstString(sp.next);

  const registry = await readRegistry();
  const state = companyState(registry, company);

  if (state.state === "retired") return <Retired company={company} prefix={`/deck/${company}/`} />;
  if (state.state === "unknown") {
    return (
      <Door company={company} name={null} tagline={null} via={via} next={null} error={error} />
    );
  }

  const next = parseNext(nextRaw, company);
  const unlocked = unlockedDecks(registry, company, await cookies());

  // A visitor who already holds an unlock still gets the door, listing their decks beside the
  // passphrase field, so a second role's passphrase can always be typed (Jason, 2026-12-16).
  // Only a link to a slide of a deck they hold goes straight through.
  if (next && unlocked.some((u) => u.role === next.role) && !error) {
    redirect(deckHref(company, next.role, next.slide));
  }

  return (
    <Door
      company={company}
      name={state.company.name}
      tagline={state.company.tagline}
      via={via}
      next={next ? deckHref(company, next.role, next.slide) : null}
      error={error}
      choices={unlocked.map((u) => ({ href: deckHref(company, u.role), title: u.deck.title }))}
    />
  );
}
