// Company decks (feature 012). The shapes of the registry and of a published deck's manifest, as
// specs/012-company-decks/data-model.md §2–§3 describes them. Real decks live in a private store,
// never in this repository; the only content here in this format is the fictional fixture under
// src/content/decks-example/.
//
// Every reader checks what it reads: a malformed file is treated as "no deck" (the visitor sees
// the neutral door), never as a server error.

export type CompanySlug = string;
export type RoleSlug = string;

export type PassphraseKind = "phrase" | "job";

export interface PassphraseEntry {
  kind: PassphraseKind;
  /** base64, 16 bytes */
  salt: string;
  /** base64, scrypt N=2^14 r=8 p=1, 32 bytes */
  hash: string;
}

export interface Deck {
  title: string;
  status: "live" | "retired";
  version: string;
  generation: number;
  passphrase: PassphraseEntry;
  publishedAt: string;
}

export interface Company {
  name: string;
  tagline: string;
  decks: Record<RoleSlug, Deck>;
}

export interface Registry {
  format: "company-deck-registry/1";
  updatedAt: string;
  companies: Record<CompanySlug, Company>;
}

export interface ManifestSlide {
  id: string;
  title: string;
  films: string[];
  /** Film name → its caption file in `media` (added 2026-12-16; absent before, and for films
   *  without captions). */
  captions?: Record<string, string>;
}

export interface Manifest {
  format: "company-deck/1";
  company: CompanySlug;
  role: RoleSlug;
  version: string;
  slides: ManifestSlide[];
  media: Array<{ file: string; sha256: string; contentType: string; bytes: number }>;
  source: { artifact: string; artifactVersion: string; readAt: string };
  report: {
    removed: Array<{ slide: string; what: string }>;
    /** To fix in the artifact; published as they are (text typed in capitals). */
    notes?: Array<{ slide: string; what: string }>;
  };
}

export const EMPTY_REGISTRY: Registry = {
  format: "company-deck-registry/1",
  updatedAt: "1970-01-01T00:00:00Z",
  companies: {},
};

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SLIDE_ID_RE = /^[A-Za-z0-9_-]{1,64}$/;
const VERSION_RE = /^(?:\d{8}T\d{6}Z|fixture)$/;
export const MEDIA_FILE_RE = /^[a-f0-9]{12}\.(?:webp|png|jpe?g|gif|svg|mp4|vtt)$/;

/**
 * Films and GIFs load ahead of the passphrase (Jason, 2026-12-16): served for a live deck without
 * an unlock, cached at Vercel's edge and in the browser, so UK readers don't wait on Washington.
 * Pictures and caption files (.vtt) still need the unlock (FR-014l).
 */
export const OPEN_MEDIA_RE = /\.(?:mp4|gif)$/;

/** The edge cache tag on a deck's open media; retiring the deck deletes it. */
export function mediaCacheTag(company: string, role: string): string {
  return `deck-media-${company}-${role}`;
}

export function isSlug(value: unknown): value is string {
  return typeof value === "string" && value.length <= 40 && SLUG_RE.test(value);
}

export function isSlideId(value: unknown): value is string {
  return typeof value === "string" && SLIDE_ID_RE.test(value) && value !== "media";
}

/** A role can't be named after the door's own unlock route. A slide can't be named "media". */
export function isRoleSlug(value: unknown): value is string {
  return isSlug(value) && value !== "unlock";
}

/** Names a company can never take: the owner route, 008's placeholders and its live secret. */
export function isReservedCompany(slug: string): boolean {
  if (slug === "owner" || slug === "ci" || slug === "dev") return true;
  const deckSlug = process.env.DECK_SLUG?.trim();
  return Boolean(deckSlug) && slug === deckSlug;
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function isString(v: unknown, max = 500): v is string {
  return typeof v === "string" && v.length > 0 && v.length <= max;
}

function checkPassphrase(v: unknown): v is PassphraseEntry {
  return (
    isRecord(v) &&
    (v.kind === "phrase" || v.kind === "job") &&
    isString(v.salt, 64) &&
    isString(v.hash, 128)
  );
}

function checkDeck(v: unknown): v is Deck {
  return (
    isRecord(v) &&
    isString(v.title, 200) &&
    (v.status === "live" || v.status === "retired") &&
    typeof v.version === "string" &&
    VERSION_RE.test(v.version) &&
    Number.isInteger(v.generation) &&
    (v.generation as number) >= 1 &&
    checkPassphrase(v.passphrase) &&
    isString(v.publishedAt, 40)
  );
}

function checkCompany(v: unknown): v is Company {
  if (!isRecord(v) || !isString(v.name, 120) || !isString(v.tagline, 90)) return false;
  if (!isRecord(v.decks)) return false;
  return Object.entries(v.decks).every(([role, deck]) => isRoleSlug(role) && checkDeck(deck));
}

/** The registry if it is well formed, otherwise null. */
export function assertRegistry(v: unknown): Registry | null {
  if (!isRecord(v) || v.format !== "company-deck-registry/1" || !isRecord(v.companies)) {
    return null;
  }
  const ok = Object.entries(v.companies).every(
    ([slug, company]) => isSlug(slug) && checkCompany(company),
  );
  return ok ? (v as unknown as Registry) : null;
}

/** The manifest if it is well formed and belongs to this deck, otherwise null. */
export function assertManifest(v: unknown, company: string, role: string): Manifest | null {
  if (!isRecord(v) || v.format !== "company-deck/1") return null;
  if (v.company !== company || v.role !== role || typeof v.version !== "string") return null;
  if (!Array.isArray(v.slides) || v.slides.length === 0 || !Array.isArray(v.media)) return null;
  const ids = new Set<string>();
  for (const m of v.media) {
    if (!isRecord(m) || typeof m.file !== "string" || !MEDIA_FILE_RE.test(m.file)) return null;
  }
  const files = new Set((v.media as Array<{ file: string }>).map((m) => m.file));
  for (const s of v.slides) {
    if (!isRecord(s) || !isSlideId(s.id) || !isString(s.title, 300) || !Array.isArray(s.films)) {
      return null;
    }
    if (ids.has(s.id)) return null;
    ids.add(s.id);
    // Captions name one of the slide's films and a caption file the deck carries.
    if (s.captions !== undefined) {
      if (!isRecord(s.captions)) return null;
      for (const [film, file] of Object.entries(s.captions)) {
        if (!s.films.includes(film) || typeof file !== "string") return null;
        if (!file.endsWith(".vtt") || !files.has(file)) return null;
      }
    }
  }
  return v as unknown as Manifest;
}
