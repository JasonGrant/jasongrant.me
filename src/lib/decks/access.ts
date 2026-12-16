import { unlockCookieName, verifyUnlock } from "./cookies";
import { verifyPassphrase } from "./passphrase";
import { readRegistry } from "./store";
import {
  type Company,
  type Deck,
  type Registry,
  isReservedCompany,
  isRoleSlug,
  isSlug,
} from "./types";

// Who may see what (feature 012, contracts/routes.md). Every page and handler under the company
// deck tree asks here; the middleware only routes (research R1). An unlock counts only while its
// signature holds, it hasn't expired, the deck exists, is live, and the cookie's generation
// matches the deck's.

export interface CookieJar {
  get(name: string): { value: string } | undefined;
}

export type CompanyState =
  | { state: "unknown" }
  | { state: "retired"; company: Company }
  | { state: "live"; company: Company };

export function companyState(registry: Registry, slug: string): CompanyState {
  if (!isSlug(slug) || isReservedCompany(slug)) return { state: "unknown" };
  const company = registry.companies[slug];
  if (!company) return { state: "unknown" };
  const anyLive = Object.values(company.decks).some((d) => d.status === "live");
  return anyLive ? { state: "live", company } : { state: "retired", company };
}

export async function resolveCompany(slug: string): Promise<CompanyState> {
  return companyState(await readRegistry(), slug);
}

/**
 * The deck a typed passphrase opens at this company's door, or null. Only this company's live
 * decks are tried, so a passphrase never opens another company's deck, and a retired door opens
 * nothing.
 */
export function matchPassphrase(
  registry: Registry,
  slug: string,
  passphrase: string,
): { role: string; generation: number } | null {
  const state = companyState(registry, slug);
  if (state.state !== "live" || !passphrase) return null;
  for (const [role, deck] of Object.entries(state.company.decks)) {
    if (deck.status === "live" && verifyPassphrase(passphrase, deck.passphrase)) {
      return { role, generation: deck.generation };
    }
  }
  return null;
}

export interface UnlockedDeck {
  role: string;
  deck: Deck;
}

/** The live decks of this company whose unlock cookie is valid. */
export function unlockedDecks(registry: Registry, slug: string, jar: CookieJar): UnlockedDeck[] {
  const state = companyState(registry, slug);
  if (state.state !== "live") return [];
  const out: UnlockedDeck[] = [];
  for (const [role, deck] of Object.entries(state.company.decks)) {
    if (deck.status !== "live") continue;
    const generation = verifyUnlock(jar.get(unlockCookieName(role))?.value, slug, role);
    if (generation !== null && generation === deck.generation) out.push({ role, deck });
  }
  return out;
}

export type DeckAccess =
  | { access: "unknown" }
  | { access: "retired"; company: Company }
  | { access: "locked"; company: Company; deck: Deck }
  | { access: "ok"; company: Company; deck: Deck };

export function deckAccess(
  registry: Registry,
  slug: string,
  role: string,
  jar: CookieJar,
): DeckAccess {
  if (!isSlug(slug) || isReservedCompany(slug) || !isRoleSlug(role)) return { access: "unknown" };
  const company = registry.companies[slug];
  const deck = company?.decks[role];
  if (!company || !deck) return { access: "unknown" };
  if (deck.status !== "live") return { access: "retired", company };
  const generation = verifyUnlock(jar.get(unlockCookieName(role))?.value, slug, role);
  if (generation === null || generation !== deck.generation) {
    return { access: "locked", company, deck };
  }
  return { access: "ok", company, deck };
}

/** True while this company's deck is live, whoever asks. Open media needs only this. */
export function deckIsLive(registry: Registry, slug: string, role: string): boolean {
  if (!isSlug(slug) || isReservedCompany(slug) || !isRoleSlug(role)) return false;
  return registry.companies[slug]?.decks[role]?.status === "live";
}

export async function requireDeck(slug: string, role: string, jar: CookieJar): Promise<DeckAccess> {
  return deckAccess(await readRegistry(), slug, role, jar);
}
