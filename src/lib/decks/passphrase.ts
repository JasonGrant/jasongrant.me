import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

// Company-deck passphrases (feature 012, research R4). Shared by the site's unlock handler and by
// scripts/deck-publish.mjs, which imports this file directly (Node strips the types), so it has
// no imports of its own beyond node:crypto and uses no TypeScript-only syntax.
//
// A passphrase is printed on a CV and typed back from paper, so matching forgives case, spaces,
// hyphens, underscores and "#". A job number also forgives the requisition prefix (R, JR, REQ)
// and leading zeros: "R-0042", "r42" and "#42" are the same. Only a slow salted hash is stored.

export type PassphraseKind = "phrase" | "job";

export interface PassphraseEntry {
  kind: PassphraseKind;
  salt: string;
  hash: string;
}

const SCRYPT = { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
const KEY_BYTES = 32;

export function normalize(input: string, kind: PassphraseKind): string {
  let s = input
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s\-_#]+/g, "");
  if (kind === "job") {
    s = s.replace(/^(?:req|jr|r)(?=\d)/, "").replace(/^0+(?=\d)/, "");
  }
  return s;
}

function derive(normalized: string, salt: Buffer): Buffer {
  return scryptSync(normalized, salt, KEY_BYTES, SCRYPT);
}

export function hashPassphrase(input: string, kind: PassphraseKind): PassphraseEntry {
  const normalized = normalize(input, kind);
  if (normalized.length < 2) throw new Error("Passphrase is too short once normalized");
  const salt = randomBytes(16);
  return { kind, salt: salt.toString("base64"), hash: derive(normalized, salt).toString("base64") };
}

export function verifyPassphrase(input: string, entry: PassphraseEntry): boolean {
  const normalized = normalize(input, entry.kind);
  if (normalized.length < 2 || normalized.length > 200) return false;
  const expected = Buffer.from(entry.hash, "base64");
  if (expected.length !== KEY_BYTES) return false;
  const actual = derive(normalized, Buffer.from(entry.salt, "base64"));
  return timingSafeEqual(actual, expected);
}
