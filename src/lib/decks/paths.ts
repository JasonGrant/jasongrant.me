// Addresses inside a company deck (feature 012). `next` arrives from a query string or a form,
// so it is accepted only when it is exactly one of this company's slide addresses: never an
// open redirect.
const SEG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SLIDE_RE = /^[A-Za-z0-9_-]{1,64}$/;

export function parseNext(
  value: string | null | undefined,
  company: string,
): { role: string; slide: string } | null {
  if (!value) return null;
  const m = /^\/deck\/([^/?#]+)\/([^/?#]+)\/([^/?#]+)$/.exec(value);
  if (!m || m[1] !== company || !SEG_RE.test(m[2]) || !SLIDE_RE.test(m[3])) return null;
  return { role: m[2], slide: m[3] };
}

export function deckHref(company: string, role: string, slide?: string): string {
  return slide ? `/deck/${company}/${role}/${slide}` : `/deck/${company}/${role}`;
}

export function firstString(v: string | string[] | undefined): string | null {
  if (Array.isArray(v)) return v[0] ?? null;
  return v ?? null;
}
