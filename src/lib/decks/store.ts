import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import {
  EMPTY_REGISTRY,
  type Manifest,
  type Registry,
  assertManifest,
  assertRegistry,
} from "./types";

// Where company decks are read from (feature 012, research R2–R3). Server code only: it reads the
// store token, so never import it from a client component.
//
// - "blob": the private Vercel Blob store, read with plain fetch and the store token, so the site
//   gains no runtime dependency and media requests can forward the browser's Range header. JSON
//   and HTML reads are cached for 60 seconds; publishing writes a new version folder first and
//   the registry last, so a change shows within a minute and never half-finished.
// - "fixture": the fictional example company in src/content/decks-example, for development and CI.
// - unset: no decks at all, so every door is the neutral one.

type StoreKind = "blob" | "fixture" | "none";

function kind(): StoreKind {
  const v = process.env.DECK_STORE;
  return v === "blob" || v === "fixture" ? v : "none";
}

// DECK_FIXTURE_ROOT points the fixture store at another folder in the same layout, such as one
// that scripts/deck-publish.mjs --store-dir wrote during a rehearsal. Never set in production,
// where DECK_STORE=fixture is refused anyway.
const FIXTURE_ROOT =
  process.env.DECK_FIXTURE_ROOT || path.join(process.cwd(), "src", "content", "decks-example");
const REVALIDATE_SECONDS = 60;

// The private store's address. Vercel sets BLOB_STORE_ID when the store is connected, and the
// address is that id, lower case, on the private Blob host (checked against the real store,
// 2026-12-15). DECK_BLOB_BASE, if set, wins.
function blobBase(): string {
  const explicit = (process.env.DECK_BLOB_BASE ?? "").replace(/\/+$/, "");
  if (explicit) return explicit;
  const id = (process.env.BLOB_STORE_ID ?? "").replace(/^store_/, "").toLowerCase();
  return id ? `https://${id}.private.blob.vercel-storage.com` : "";
}

function blobUrl(key: string): string {
  return `${blobBase()}/${key}`;
}

function authHeader(): Record<string, string> {
  return { Authorization: `Bearer ${process.env.BLOB_READ_WRITE_TOKEN ?? ""}` };
}

/**
 * `fresh` skips both caches: the site's 60-second one and the store's own CDN copy (`cache=0`).
 * Films use it, because whatever they answer may be kept at Vercel's edge for a year.
 */
async function readText(key: string, fresh = false): Promise<string | null> {
  const k = kind();
  if (k === "none") return null;
  if (k === "fixture") {
    try {
      return await readFile(path.join(FIXTURE_ROOT, key), "utf8");
    } catch {
      return null;
    }
  }
  try {
    const res = fresh
      ? await fetch(`${blobUrl(key)}?cache=0`, { headers: authHeader(), cache: "no-store" })
      : await fetch(blobUrl(key), {
          headers: authHeader(),
          next: { revalidate: REVALIDATE_SECONDS },
        });
    if (res.ok) return await res.text();
    if (res.status !== 404) storeWarning(key, `HTTP ${res.status}`);
    return null;
  } catch (err) {
    storeWarning(key, err instanceof Error ? err.message : "fetch failed");
    return null;
  }
}

// Visitors see the neutral door when the store can't be read; the server log says why. It names
// the key, the failure and where the address came from, never the address, token or contents.
function storeWarning(key: string, problem: string): void {
  const source = process.env.DECK_BLOB_BASE ? "DECK_BLOB_BASE" : "derived from BLOB_STORE_ID";
  const host = blobBase();
  const shape = /^https:\/\/[a-z0-9]+\.private\.blob\.vercel-storage\.com$/.test(host)
    ? "well formed"
    : "MALFORMED";
  console.warn(
    `company decks: couldn't read ${key} from the store (${problem}); address ${source}, ${shape}; token ${process.env.BLOB_READ_WRITE_TOKEN ? "present" : "missing"}`,
  );
}

async function readJson(key: string, fresh = false): Promise<unknown> {
  const text = await readText(key, fresh);
  if (text === null) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

export async function readRegistry({ fresh = false } = {}): Promise<Registry> {
  return assertRegistry(await readJson("decks/registry.json", fresh)) ?? EMPTY_REGISTRY;
}

function versionKey(company: string, role: string, version: string, file: string): string {
  return `decks/${company}/${role}/${version}/${file}`;
}

export async function readManifest(
  company: string,
  role: string,
  version: string,
): Promise<Manifest | null> {
  return assertManifest(
    await readJson(versionKey(company, role, version, "manifest.json")),
    company,
    role,
  );
}

export async function readDeckCss(company: string, role: string, version: string): Promise<string> {
  return (await readText(versionKey(company, role, version, "deck.css"))) ?? "";
}

export async function readSlide(
  company: string,
  role: string,
  version: string,
  slideId: string,
): Promise<string | null> {
  return readText(versionKey(company, role, version, `slides/${slideId}.html`));
}

const CONTENT_TYPES: Record<string, string> = {
  webp: "image/webp",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  svg: "image/svg+xml",
  mp4: "video/mp4",
  vtt: "text/vtt; charset=utf-8",
};

export interface MediaAnswer {
  status: number;
  headers: Headers;
  body: ReadableStream<Uint8Array> | Uint8Array | null;
}

function parseRange(range: string | null, size: number): { start: number; end: number } | null {
  const m = range ? /^bytes=(\d*)-(\d*)$/.exec(range.trim()) : null;
  if (!m || (m[1] === "" && m[2] === "")) return null;
  let start: number;
  let end: number;
  if (m[1] === "") {
    start = Math.max(0, size - Number(m[2]));
    end = size - 1;
  } else {
    start = Number(m[1]);
    end = m[2] === "" ? size - 1 : Math.min(Number(m[2]), size - 1);
  }
  return start <= end && start < size ? { start, end } : null;
}

/**
 * A media file of a deck, honouring Range (research R7). The caller has already checked the
 * visitor's unlock and the file name. Never cached on the CDN.
 */
export async function fetchMedia(
  company: string,
  role: string,
  file: string,
  range: string | null,
): Promise<MediaAnswer | null> {
  const k = kind();
  if (k === "none") return null;
  const key = `decks/${company}/${role}/media/${file}`;
  const ext = file.slice(file.lastIndexOf(".") + 1);
  const contentType = CONTENT_TYPES[ext] ?? "application/octet-stream";

  if (k === "fixture") {
    const full = path.join(FIXTURE_ROOT, key);
    let size: number;
    try {
      size = (await stat(full)).size;
    } catch {
      return null;
    }
    const bytes = new Uint8Array(await readFile(full));
    const headers = new Headers({ "Content-Type": contentType, "Accept-Ranges": "bytes" });
    const r = parseRange(range, size);
    if (!r) {
      headers.set("Content-Length", String(size));
      return { status: 200, headers, body: bytes };
    }
    headers.set("Content-Range", `bytes ${r.start}-${r.end}/${size}`);
    headers.set("Content-Length", String(r.end - r.start + 1));
    return { status: 206, headers, body: bytes.subarray(r.start, r.end + 1) };
  }

  const res = await fetch(blobUrl(key), {
    headers: { ...authHeader(), ...(range ? { Range: range } : {}) },
    cache: "no-store",
  });
  if (res.status !== 200 && res.status !== 206) return null;
  const headers = new Headers({ "Content-Type": contentType, "Accept-Ranges": "bytes" });
  for (const h of ["Content-Length", "Content-Range", "ETag"]) {
    const v = res.headers.get(h);
    if (v) headers.set(h, v);
  }
  return { status: res.status, headers, body: res.body };
}
