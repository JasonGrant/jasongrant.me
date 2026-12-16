// The way back to a company deck from the rest of the site (feature 012, FR-044). The deck's
// unlock cookie is scoped to /deck/<company> and can't be read elsewhere, so the viewer also leaves
// this one at the site root: the address of the last slide shown, and nothing else. It is set and
// read in the browser only, so the site's pages stay static. It grants nothing: the address it
// names still asks for the passphrase once the unlock has expired.
//
// Client-safe and import-free, because the site header loads it on every page.

export const RETURN_COOKIE = "jg_deck";
const RETURN_DAYS = 30;

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SLIDE = /^[A-Za-z0-9_-]{1,64}$/;

export type DeckReturn = { company: string; href: string };

/** Reads the cookie from `document.cookie`; anything malformed reads as no deck. */
export function readDeckReturn(cookies: string): DeckReturn | null {
  const raw = cookies
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${RETURN_COOKIE}=`))
    ?.slice(RETURN_COOKIE.length + 1);
  if (!raw) return null;
  let parts: string[];
  try {
    parts = decodeURIComponent(raw).split("/");
  } catch {
    return null;
  }
  if (parts.length !== 3) return null;
  const [company, role, slide] = parts;
  if (!SLUG.test(company) || company.length > 40) return null;
  if (!SLUG.test(role) || role.length > 40) return null;
  if (!SLIDE.test(slide)) return null;
  return { company, href: `/deck/${company}/${role}/${slide}` };
}

export function rememberDeck(company: string, role: string, slide: string): void {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${RETURN_COOKIE}=${encodeURIComponent(`${company}/${role}/${slide}`)}; Path=/; Max-Age=${RETURN_DAYS * 24 * 60 * 60}; SameSite=Lax${secure}`;
}

/** Forgets the deck if the cookie points under `prefix` (a retired notice calls this with its own
 *  address, `/deck/<company>/` or `/deck/<company>/<role>/`). */
export function forgetDeck(prefix: string): void {
  if (!readDeckReturn(document.cookie)?.href.startsWith(prefix)) return;
  document.cookie = `${RETURN_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
}
