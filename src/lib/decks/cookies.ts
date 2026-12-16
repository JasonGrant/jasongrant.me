import { createHmac, timingSafeEqual } from "node:crypto";

// Company-deck cookies (feature 012, research R5–R6, data-model.md §4). Shared with
// scripts/check-decks.mjs and scripts/gate-urls.mjs, which import this file directly, so it has
// no imports beyond node:crypto and no TypeScript-only syntax.
//
// An unlock names one deck and nothing about the visitor. Its signature covers the company, so a
// cookie copied to another company's path fails. `generation` lets a deliberate passphrase change
// end every earlier unlock; the deck's status is checked against the registry on every request,
// so a retired deck stays closed whatever cookie a browser holds.

export const UNLOCK_DAYS = 30;
export const TRIES_WINDOW_SECONDS = 10 * 60;
export const TRIES_LIMIT = 10;
export const TRIES_WAIT_SECONDS = 5 * 60;

function secret(): string {
  const s = process.env.DECK_COOKIE_SECRET ?? "";
  if (s.length < 32) throw new Error("DECK_COOKIE_SECRET is missing or shorter than 32 characters");
  return s;
}

function mac(text: string, key = secret()): string {
  return createHmac("sha256", key).update(text).digest("base64url");
}

function same(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function unlockCookieName(role: string): string {
  return `deck_${role}`;
}

export function signUnlock(
  company: string,
  role: string,
  generation: number,
  now = Date.now(),
  key?: string,
): string {
  const exp = Math.floor(now / 1000) + UNLOCK_DAYS * 24 * 60 * 60;
  return `v1.${role}.${exp}.${generation}.${mac(`${company}|${role}|${exp}|${generation}`, key)}`;
}

/** The unlock's generation when the cookie is genuine and unexpired, otherwise null. */
export function verifyUnlock(
  value: string | undefined,
  company: string,
  role: string,
  now = Date.now(),
): number | null {
  if (!value) return null;
  const parts = value.split(".");
  if (parts.length !== 5 || parts[0] !== "v1" || parts[1] !== role) return null;
  const exp = Number(parts[2]);
  const generation = Number(parts[3]);
  if (!Number.isInteger(exp) || !Number.isInteger(generation)) return null;
  if (exp * 1000 <= now) return null;
  return same(parts[4], mac(`${company}|${role}|${exp}|${generation}`)) ? generation : null;
}

export interface Tries {
  count: number;
  windowStart: number;
}

export function signTries(company: string, tries: Tries): string {
  const { count, windowStart } = tries;
  return `${count}.${windowStart}.${mac(`${company}|${count}|${windowStart}`)}`;
}

export function verifyTries(value: string | undefined, company: string, now = Date.now()): Tries {
  const fresh = { count: 0, windowStart: Math.floor(now / 1000) };
  if (!value) return fresh;
  const [c, w, sig] = value.split(".");
  const count = Number(c);
  const windowStart = Number(w);
  if (!Number.isInteger(count) || !Number.isInteger(windowStart) || !sig) return fresh;
  if (!same(sig, mac(`${company}|${count}|${windowStart}`))) return fresh;
  if (Math.floor(now / 1000) - windowStart > TRIES_WINDOW_SECONDS + TRIES_WAIT_SECONDS) {
    return fresh;
  }
  return { count, windowStart };
}

export function isThrottled(tries: Tries, now = Date.now()): boolean {
  const age = Math.floor(now / 1000) - tries.windowStart;
  return tries.count >= TRIES_LIMIT && age <= TRIES_WINDOW_SECONDS + TRIES_WAIT_SECONDS;
}

export function deckCookiePath(company: string): string {
  return `/deck/${company}`;
}

export const VIA_VALUES = ["cv", "email", "linkedin", "other", "direct"] as const;
export type Via = (typeof VIA_VALUES)[number];

export function parseVia(value: string | null | undefined): Via {
  if (!value) return "direct";
  return (VIA_VALUES as readonly string[]).includes(value) ? (value as Via) : "other";
}
