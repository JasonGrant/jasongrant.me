// Company decks (feature 012): publish, retire, restore and list decks in the private store.
// specs/012-company-decks/contracts/publish.md is the contract; quickstart.md §3 the procedure.
//
//   npm run deck:publish -- publish --source <dir> --company <c> --role <r> \
//     --name "<Company>" --tagline "<door line>" --title "<role title>" --kind phrase|job
//   npm run deck:publish -- retire  --company <c> --role <r>
//   npm run deck:publish -- restore --company <c> --role <r>
//   npm run deck:publish -- list
//
// Options: --store-dir <path> writes to a local folder in the store layout instead of Vercel
// Blob (rehearsals and the fixture); --base <url> is where the check runs (default
// https://jasongrant.me; skipped with --store-dir unless --base is given); --new-passphrase
// changes an existing deck's passphrase and ends its earlier unlocks; --no-check skips the check;
// --history-dir <path> is where manifest.json and media.json go (default: the folder holding
// --source); --version <id> fixes the version name (the fixture uses "fixture").
//
// Secrets: the store token comes from .env.decks.local (vercel env pull), the passphrase from
// DECK_PASSPHRASE or a hidden prompt, never from an argument. Nothing secret is ever printed.
// Exit codes: 0 done and checked, 1 nothing written (validation or conversion failed),
// 2 written but the check failed.

import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { createInterface } from "node:readline";
import { hashPassphrase, verifyPassphrase } from "../src/lib/decks/passphrase.ts";
import {
  OPEN_MEDIA_RE,
  assertRegistry,
  isReservedCompany,
  isRoleSlug,
  isSlug,
  mediaCacheTag,
} from "../src/lib/decks/types.ts";
import { ConvertError, convertDeck } from "./lib/deck-convert.mjs";

// ---------------------------------------------------------------------------------------------
// Arguments and environment

function parseArgs(argv) {
  const [command, ...rest] = argv;
  const opts = {};
  for (let i = 0; i < rest.length; i++) {
    const a = rest[i];
    if (!a.startsWith("--")) throw new ConvertError(`Unexpected argument: ${a}`);
    const key = a.slice(2);
    if (["new-passphrase", "no-check"].includes(key)) opts[key] = true;
    else opts[key] = rest[++i];
  }
  return { command, opts };
}

function loadEnvFile(file) {
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line);
    if (!m || process.env[m[1]] !== undefined) continue;
    const value = m[2].replace(/^["']|["']$/g, "");
    // Vercel pulls Sensitive variables as a placeholder; leave them unset.
    if (value && value !== "[SENSITIVE]") process.env[m[1]] = value;
  }
}

function fail(message, code = 1) {
  console.error(`deck-publish: ${message}`);
  process.exit(code);
}

async function readPassphrase(prompt) {
  if (process.env.DECK_PASSPHRASE) return process.env.DECK_PASSPHRASE;
  if (!process.stdin.isTTY) fail("set DECK_PASSPHRASE or run in a terminal to be prompted.");
  const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  rl._writeToOutput = (s) => {
    if (s.includes(prompt)) process.stdout.write(prompt);
  };
  const answer = await new Promise((resolve) => rl.question(prompt, resolve));
  rl.close();
  process.stdout.write("\n");
  return answer;
}

// ---------------------------------------------------------------------------------------------
// Stores: a local folder, or the private Vercel Blob store

function localStore(dir) {
  return {
    kind: `local folder ${dir}`,
    async read(key) {
      const p = path.join(dir, key);
      return existsSync(p) ? readFileSync(p) : null;
    },
    async exists(key) {
      return existsSync(path.join(dir, key));
    },
    async write(key, body) {
      const p = path.join(dir, key);
      mkdirSync(path.dirname(p), { recursive: true });
      writeFileSync(p, body);
    },
  };
}

async function blobStore() {
  // Vercel won't pull the values of Sensitive variables, so BLOB_READ_WRITE_TOKEN usually arrives
  // as "[SENSITIVE]". The pull also brings a short-lived VERCEL_OIDC_TOKEN and BLOB_STORE_ID, which
  // the SDK signs in with on its own: better than a long-lived write token on disk.
  const rw = process.env.BLOB_READ_WRITE_TOKEN;
  const oidc = Boolean(process.env.VERCEL_OIDC_TOKEN && process.env.BLOB_STORE_ID);
  if (!rw && !oidc) {
    fail(
      "no store credentials: run `vercel env pull .env.decks.local --environment production` (it brings a short-lived OIDC token and BLOB_STORE_ID).",
    );
  }
  const token = rw || undefined;
  const { get, head, put } = await import("@vercel/blob");
  return {
    kind: "private Vercel Blob store",
    async read(key) {
      const r = await get(key, { access: "private", token, useCache: false });
      if (!r || r.statusCode !== 200 || !r.stream) return null;
      return Buffer.from(await new Response(r.stream).arrayBuffer());
    },
    async exists(key) {
      try {
        await head(key, { token });
        return true;
      } catch {
        return false;
      }
    },
    async write(key, body, contentType, overwrite = false) {
      await put(key, body, {
        access: "private",
        token,
        contentType,
        addRandomSuffix: false,
        allowOverwrite: overwrite,
        cacheControlMaxAge: 60,
      });
    },
  };
}

const REGISTRY_KEY = "decks/registry.json";

async function readRegistry(store) {
  const raw = await store.read(REGISTRY_KEY);
  if (!raw) {
    return {
      format: "company-deck-registry/1",
      updatedAt: new Date().toISOString(),
      companies: {},
    };
  }
  const reg = assertRegistry(JSON.parse(raw.toString("utf8")));
  if (!reg) fail("the store's registry is malformed; fix it by hand before publishing.");
  return reg;
}

async function writeRegistry(store, registry) {
  registry.updatedAt = new Date().toISOString();
  await store.write(
    REGISTRY_KEY,
    `${JSON.stringify(registry, null, 2)}\n`,
    "application/json",
    true,
  );
}

function versionId(now = new Date()) {
  return now
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d+Z$/, "Z");
}

// ---------------------------------------------------------------------------------------------
// The check (FR-031): the door opens with the passphrase, every slide shows, every file loads

async function checkLive({ base, company, role, passphrase, slides, media, waitMs = 120000 }) {
  const deadline = Date.now() + waitMs;
  let last = "";
  while (true) {
    last = await (async () => {
      const unlock = await fetch(`${base}/deck/${company}/unlock`, {
        method: "POST",
        redirect: "manual",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ passphrase, via: "direct" }),
      });
      const cookie = (unlock.headers.getSetCookie?.() ?? [])
        .map((c) => c.split(";")[0])
        .find((c) => c.startsWith(`deck_${role}=`));
      if (unlock.status !== 303 || !cookie) return `the door didn't open (${unlock.status})`;
      for (const s of slides) {
        const r = await fetch(`${base}/deck/${company}/${role}/${s.id}`, {
          headers: { cookie },
          redirect: "manual",
        });
        if (r.status !== 200) return `slide ${s.id} answered ${r.status}`;
      }
      for (const m of media) {
        const r = await fetch(`${base}/deck/${company}/${role}/media/${m.file}`, {
          headers: { cookie, range: "bytes=0-0" },
        });
        if (r.status !== 200 && r.status !== 206) return `media ${m.file} answered ${r.status}`;
      }
      return "";
    })().catch((e) => `the check couldn't reach ${base}: ${e.message}`);
    if (!last || Date.now() > deadline) return last;
    await new Promise((r) => setTimeout(r, 10000));
  }
}

async function checkRetired({ base, company, role, firstSlide, mediaFile, waitMs = 120000 }) {
  const deadline = Date.now() + waitMs;
  while (true) {
    const page = await fetch(`${base}/deck/${company}/${role}/${firstSlide}`).then((r) => r.text());
    const m = mediaFile
      ? await fetch(`${base}/deck/${company}/${role}/media/${mediaFile}`).then((r) => r.status)
      : 404;
    if (page.includes("This deck has been retired") && m === 404) return "";
    if (Date.now() > deadline) return "the deck still answers as live";
    await new Promise((r) => setTimeout(r, 10000));
  }
}

async function checkRestored({ base, company, role, firstSlide, waitMs = 120000 }) {
  const deadline = Date.now() + waitMs;
  while (true) {
    const door = await fetch(`${base}/deck/${company}`).then((r) => r.text());
    // Without an unlock, a live deck's slide sends the visitor to the door; a retired one doesn't.
    const slide = await fetch(`${base}/deck/${company}/${role}/${firstSlide}`, {
      redirect: "manual",
    });
    const toDoor = slide.status >= 300 && slide.status < 400;
    if (!door.includes("has been retired") && door.includes('name="passphrase"') && toDoor) {
      return "";
    }
    if (Date.now() > deadline) return "the deck still answers as retired";
    await new Promise((r) => setTimeout(r, 10000));
  }
}

// ---------------------------------------------------------------------------------------------
// Commands

async function publish(store, opts) {
  const { company, role } = opts;
  if (!isSlug(company) || isReservedCompany(company)) fail(`"${company}" can't be a company name.`);
  if (!isRoleSlug(role)) fail(`"${role}" can't be a role name.`);
  if (!opts.source) fail("--source is required.");

  const registry = await readRegistry(store);
  const existingCompany = registry.companies[company];
  const existing = existingCompany?.decks[role];
  const name = opts.name ?? existingCompany?.name;
  const tagline = opts.tagline ?? existingCompany?.tagline;
  const title = opts.title ?? existing?.title;
  if (!name || !tagline || !title)
    fail("--name, --tagline and --title are required for a new deck.");
  if (tagline.length > 90) fail("the tagline must be 90 characters or fewer.");

  // Convert first: nothing is written if the deck isn't safe to publish.
  const bundle = convertDeck({ sourceDir: path.resolve(opts.source), company, role });

  let passEntry = existing?.passphrase;
  let generation = existing?.generation ?? 1;
  let passphrase = null;
  if (!existing || opts["new-passphrase"]) {
    const kind = opts.kind ?? existing?.passphrase.kind;
    if (kind !== "phrase" && kind !== "job")
      fail("--kind phrase|job is required for a new passphrase.");
    passphrase = await readPassphrase(`Passphrase for ${company}/${role}: `);
    for (const [otherRole, other] of Object.entries(existingCompany?.decks ?? {})) {
      if (otherRole !== role && verifyPassphrase(passphrase, other.passphrase)) {
        fail(`That passphrase already opens ${otherRole}.`);
      }
    }
    passEntry = hashPassphrase(passphrase, kind);
    if (existing) generation += 1;
  } else if (process.env.DECK_PASSPHRASE) {
    passphrase = process.env.DECK_PASSPHRASE;
  }

  const prefix = `decks/${company}/${role}`;
  // Versions are immutable once written (research R3): never reuse one, even two publishes apart
  // by less than a second. Only the fixture keeps its fixed name.
  let version = opts.version ?? versionId();
  if (!/^(?:\d{8}T\d{6}Z|fixture)$/.test(version)) fail(`"${version}" isn't a version name.`);
  while (version !== "fixture" && (await store.exists(`${prefix}/${version}/manifest.json`))) {
    await new Promise((r) => setTimeout(r, 1000));
    version = versionId();
  }
  let uploaded = 0;
  for (const m of bundle.media) {
    const key = `${prefix}/media/${m.file}`;
    if (!(await store.exists(key))) {
      // Caption files are cleaned while converting, so they carry their bytes; the rest are read.
      await store.write(key, m.body ?? readFileSync(m.srcPath), m.contentType);
      uploaded++;
    }
  }
  const manifest = {
    format: "company-deck/1",
    company,
    role,
    version,
    slides: bundle.slides.map(({ id, title: t, films, captions }) => ({
      id,
      title: t,
      films,
      ...(captions ? { captions } : {}),
    })),
    media: bundle.media.map(({ file, sha256, contentType, bytes }) => ({
      file,
      sha256,
      contentType,
      bytes,
    })),
    source: bundle.source,
    report: bundle.report,
  };
  for (const s of bundle.slides) {
    await store.write(
      `${prefix}/${version}/slides/${s.id}.html`,
      s.html,
      "text/html; charset=utf-8",
    );
  }
  await store.write(`${prefix}/${version}/deck.css`, bundle.css, "text/css; charset=utf-8");
  await store.write(
    `${prefix}/${version}/manifest.json`,
    `${JSON.stringify(manifest, null, 2)}\n`,
    "application/json",
  );

  // The registry last, so a half-finished publish is never visible (research R3).
  registry.companies[company] ??= { name, tagline, decks: {} };
  registry.companies[company].name = name;
  registry.companies[company].tagline = tagline;
  registry.companies[company].decks[role] = {
    title,
    status: "live",
    version,
    generation,
    passphrase: passEntry,
    publishedAt: new Date().toISOString(),
  };
  await writeRegistry(store, registry);

  // The history copy for Cortex, beside the source folder: never the passphrase or its hash.
  const historyDir = path.resolve(opts["history-dir"] ?? path.dirname(path.resolve(opts.source)));
  mkdirSync(historyDir, { recursive: true });
  writeFileSync(path.join(historyDir, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
  writeFileSync(
    path.join(historyDir, "media.json"),
    `${JSON.stringify(manifest.media, null, 2)}\n`,
  );

  const bytes = bundle.media.reduce((n, m) => n + m.bytes, 0);
  console.log(`Published ${company}/${role} (version ${version}) to the ${store.kind}.`);
  console.log(
    `  ${bundle.slides.length} slides; ${bundle.media.length} media files (${(bytes / 1e6).toFixed(1)} MB, ${uploaded} new)`,
  );
  console.log(`  Door: https://jasongrant.me/deck/${company}`);
  if (generation > 1 && opts["new-passphrase"])
    console.log("  New passphrase: earlier unlocks have ended.");
  if (bundle.report.removed.length) {
    console.log("  Removed or changed while converting:");
    for (const r of bundle.report.removed) console.log(`    - ${r.slide}: ${r.what}`);
  } else {
    console.log("  Nothing was removed while converting.");
  }
  if (bundle.report.notes?.length) {
    console.log("  To fix in the artifact (published as they are):");
    for (const r of bundle.report.notes) console.log(`    - ${r.slide}: ${r.what}`);
  }

  const base = opts.base ?? (opts["store-dir"] ? null : "https://jasongrant.me");
  if (opts["no-check"] || !base) {
    console.log("  Check skipped.");
    return 0;
  }
  if (!passphrase) {
    console.log("  Check skipped: set DECK_PASSPHRASE to check a republished deck.");
    return 0;
  }
  const problem = await checkLive({
    base,
    company,
    role,
    passphrase,
    slides: manifest.slides,
    media: manifest.media,
  });
  if (problem) {
    console.error(`  Check FAILED against ${base}: ${problem}`);
    return 2;
  }
  console.log(`  Check passed against ${base}: the door opens and every slide and file loads.`);
  return 0;
}

async function setStatus(store, opts, status) {
  const { company, role } = opts;
  const registry = await readRegistry(store);
  const deck = registry.companies[company]?.decks[role];
  if (!deck) fail(`${company}/${role} isn't in the store.`);
  deck.status = status;
  await writeRegistry(store, registry);
  console.log(`${company}/${role} is now ${status}.`);

  // A retired deck's films and GIFs may sit in Vercel's edge cache: delete them there too, at
  // once rather than on their next request (the CLI is signed in and linked to this project).
  if (status === "retired" && !opts["store-dir"]) {
    const tag = mediaCacheTag(company, role);
    const run = spawnSync("vercel", ["cache", "dangerously-delete", "--tag", tag, "--yes"], {
      encoding: "utf8",
    });
    if (run.status === 0) console.log(`  Its films are gone from the edge cache (tag ${tag}).`);
    else {
      console.error(
        `  Couldn't clear the edge cache. Run: vercel cache dangerously-delete --tag ${tag} --yes`,
      );
    }
  }

  const base = opts.base ?? (opts["store-dir"] ? null : "https://jasongrant.me");
  if (opts["no-check"] || !base) return 0;
  const raw = await store.read(`decks/${company}/${role}/${deck.version}/manifest.json`);
  const manifest = raw ? JSON.parse(raw.toString("utf8")) : null;
  const firstSlide = manifest?.slides?.[0]?.id ?? "cover";
  const problem =
    status === "retired"
      ? await checkRetired({
          base,
          company,
          role,
          firstSlide,
          // A film if there is one: it's the kind the edge could still be holding.
          mediaFile: (
            manifest?.media?.find((m) => OPEN_MEDIA_RE.test(m.file)) ?? manifest?.media?.[0]
          )?.file,
        })
      : await checkRestored({ base, company, role, firstSlide });
  if (problem) {
    console.error(`  Check FAILED against ${base}: ${problem}`);
    return 2;
  }
  console.log(
    status === "retired"
      ? `  Check passed against ${base}: its slides show the retired notice and its files are gone.`
      : `  Check passed against ${base}: the door asks for the passphrase and the deck leads to it.`,
  );
  return 0;
}

async function list(store) {
  const registry = await readRegistry(store);
  const rows = [];
  for (const [company, c] of Object.entries(registry.companies)) {
    for (const [role, d] of Object.entries(c.decks)) {
      const raw = await store.read(`decks/${company}/${role}/${d.version}/manifest.json`);
      const slides = raw ? JSON.parse(raw.toString("utf8")).slides.length : "?";
      rows.push(
        `${company}/${role}  ${d.status}  version ${d.version}  ${slides} slides  published ${d.publishedAt}`,
      );
    }
  }
  console.log(rows.length ? rows.join("\n") : "No decks in the store.");
  return 0;
}

// ---------------------------------------------------------------------------------------------

async function main() {
  loadEnvFile(path.resolve(".env.decks.local"));
  const { command, opts } = parseArgs(process.argv.slice(2));
  const store = opts["store-dir"] ? localStore(path.resolve(opts["store-dir"])) : await blobStore();
  if (command === "publish") return publish(store, opts);
  if (command === "retire") return setStatus(store, opts, "retired");
  if (command === "restore") return setStatus(store, opts, "live");
  if (command === "list") return list(store);
  fail("usage: deck-publish publish|retire|restore|list [options] (see the comment at the top)");
}

main().then(
  (code) => process.exit(code ?? 0),
  (err) => {
    if (err instanceof ConvertError) fail(err.message, 1);
    console.error("deck-publish: unexpected error:", err?.message ?? err);
    process.exit(1);
  },
);
