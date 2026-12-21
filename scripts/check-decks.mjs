// Company decks (feature 012): checks passphrase matching, cookie signing and the fictional
// fixture (contracts/gates.md). A check of the same kind as axe-check.mjs, not a test suite
// (constitution Principle III). Exits 1 on any failure.
//
//   node --experimental-strip-types scripts/check-decks.mjs

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { register } from "node:module";
import path from "node:path";
import { signTries, signUnlock, verifyTries, verifyUnlock } from "../src/lib/decks/cookies.ts";
import { isOwner, timeBand, viaFromCookies } from "../src/lib/decks/eventValues.ts";
import { tagSiteLinks } from "../src/lib/decks/links.ts";
import { hashPassphrase, normalize, verifyPassphrase } from "../src/lib/decks/passphrase.ts";
import {
  MEDIA_FILE_RE,
  OPEN_MEDIA_RE,
  assertManifest,
  assertRegistry,
  isReservedCompany,
} from "../src/lib/decks/types.ts";
import {
  ConvertError,
  barCoversFilm,
  cleanCaptions,
  dropCaps,
  moovAfterMdat,
  rewriteStyle,
  typedCaps,
} from "./lib/deck-convert.mjs";

process.env.DECK_COOKIE_SECRET ??= "check-decks-placeholder-not-a-secret-0";

// The site's own TypeScript imports its neighbours without an extension ("./cookies"), which
// Next resolves and Node doesn't. This hook adds ".ts" for those, so section 6 below can import
// the access rules the routes use, unchanged.
register(
  `data:text/javascript,${encodeURIComponent(
    `export async function resolve(s, c, next) {
      const bare = /^\\.\\.?\\//.test(s) && !/\\.[cm]?[jt]sx?$/.test(s);
      return next(bare && c.parentURL?.endsWith(".ts") ? \`\${s}.ts\` : s, c);
    }`,
  )}`,
);
const { deckAccess, matchPassphrase } = await import("../src/lib/decks/access.ts");

const failures = [];
const check = (ok, what) => {
  if (!ok) failures.push(what);
};

// 1. Normalization (contracts/gates.md).
const same = (a, b, kind) => normalize(a, kind) === normalize(b, kind);
check(same("Blue  Harbour", "blue-harbour", "phrase"), "phrase: spaces and hyphens");
check(same("blue-harbour", "BLUEHARBOUR", "phrase"), "phrase: case");
check(same("blue_harbour#", "blue harbour", "phrase"), "phrase: underscores and #");
check(same("R-0042", "r42", "job"), "job: R prefix and leading zeros");
check(same("R-0042", "#42", "job"), "job: # and leading zeros");
check(same("JR104562", "104562", "job"), "job: JR prefix");
check(same("REQ-77", "77", "job"), "job: REQ prefix");
check(!same("R-0042", "42", "phrase"), "phrase must keep the R and the zeros");
check(!same("R-0042", "R-0043", "job"), "different job numbers must differ");

// 2. Hash and verify.
const entry = hashPassphrase("Blue Harbour", "phrase");
check(verifyPassphrase("blue-harbour", entry), "verify: normalized match");
check(!verifyPassphrase("blue harbor", entry), "verify: a near miss must fail");
check(!verifyPassphrase("", entry), "verify: empty must fail");
const entry2 = hashPassphrase("Blue Harbour", "phrase");
check(entry.salt !== entry2.salt && entry.hash !== entry2.hash, "hash: salts must differ");

// 3. Cookies.
const now = Date.UTC(2026, 11, 15);
const unlock = signUnlock("example", "design-lead", 1, now);
check(verifyUnlock(unlock, "example", "design-lead", now) === 1, "unlock: round trip");
check(verifyUnlock(unlock, "other-co", "design-lead", now) === null, "unlock: other company");
check(verifyUnlock(unlock, "example", "research-lead", now) === null, "unlock: other role");
check(
  verifyUnlock(unlock, "example", "design-lead", now + 31 * 24 * 3600 * 1000) === null,
  "unlock: expires after 30 days",
);
const tampered = unlock.replace(".1.", ".2.");
check(verifyUnlock(tampered, "example", "design-lead", now) === null, "unlock: generation tamper");
const tries = signTries("example", { count: 3, windowStart: Math.floor(now / 1000) });
check(verifyTries(tries, "example", now).count === 3, "tries: round trip");
check(verifyTries(tries, "other-co", now).count === 0, "tries: other company resets");

// 4. The fixture.
const root = "src/content/decks-example/decks";
const registry = assertRegistry(JSON.parse(readFileSync(path.join(root, "registry.json"), "utf8")));
check(registry !== null, "fixture: registry is well formed");
const expected = {
  "example/design-lead": "blue harbour",
  "example/research-lead": "r42",
  "example/ops-lead": "quiet orchard",
  "example-closed/generalist": "night ferry",
};
if (registry) {
  for (const [company, c] of Object.entries(registry.companies)) {
    const seen = new Set();
    for (const [role, deck] of Object.entries(c.decks)) {
      const key = `${company}/${role}`;
      const dir = path.join(root, company, role, deck.version);
      const manifest = assertManifest(
        JSON.parse(readFileSync(path.join(dir, "manifest.json"), "utf8")),
        company,
        role,
      );
      check(manifest !== null, `fixture: ${key} manifest is well formed`);
      if (manifest) {
        for (const s of manifest.slides) {
          check(existsSync(path.join(dir, "slides", `${s.id}.html`)), `fixture: ${key}/${s.id}`);
        }
        for (const m of manifest.media) {
          check(existsSync(path.join(root, company, role, "media", m.file)), `fixture: ${m.file}`);
        }
      }
      check(
        expected[key] !== undefined && verifyPassphrase(expected[key], deck.passphrase),
        `fixture: ${key} passphrase matches README`,
      );
      for (const other of seen) {
        check(!verifyPassphrase(other, deck.passphrase), `fixture: ${key} shares a passphrase`);
      }
      seen.add(expected[key]);
    }
  }
  const slideFiles = readdirSync(root, { recursive: true }).filter((f) =>
    String(f).endsWith(".html"),
  );
  for (const f of slideFiles) {
    const html = readFileSync(path.join(root, String(f)), "utf8");
    check(!/<script|\son\w+=|javascript:/i.test(html), `fixture: ${f} holds script`);
    check(!/uppercase|small-caps/i.test(html), `fixture: ${f} sets all caps`);
  }
  // Pinch zoom on the phone stack (US6, FR-018): no slide or deck style may take it away.
  const styleFiles = readdirSync(root, { recursive: true }).filter((f) =>
    /\.(?:html|css)$/.test(String(f)),
  );
  const zoomed = rewriteStyle("color:red;touch-action:none;Touch-Action: pan-x", "check");
  check(
    !/touch-action/i.test(zoomed) && /color:red/.test(zoomed),
    "publish: touch-action is dropped",
  );
  for (const f of styleFiles) {
    const text = readFileSync(path.join(root, String(f)), "utf8");
    check(
      !/touch-action\s*:\s*(?:none|pan-[xy]\b(?![^;]*pinch-zoom))/i.test(text),
      `fixture: ${f} blocks pinch zoom`,
    );
  }
}

// 5. No all caps on slides (the site's rule since 010).
const caps = (style) => dropCaps(style).style.replace(/\s+/g, "");
check(
  caps("font-size:24px; letter-spacing:3px; text-transform:uppercase; color:#908a7b") ===
    "font-size:24px;color:#908a7b",
  "caps: uppercase and its tracking go",
);
check(
  caps("letter-spacing:-1px; text-transform: UPPERCASE") === "letter-spacing:-1px",
  "caps: negative tracking stays",
);
check(caps("font-variant: all-small-caps; color:red") === "color:red", "caps: small caps go");
check(
  caps("letter-spacing:0.2em; color:red") === "letter-spacing:0.2em;color:red",
  "caps: tracking without caps stays",
);
check(caps("text-transform: capitalize") === "text-transform:capitalize", "caps: capitalize stays");
check(typedCaps("PREPARED FOR EXAMPLE LTD").length === 1, "caps: a typed run is reported");
check(typedCaps("AI and UX at a SaaS company").length === 0, "caps: acronyms pass");
check(typedCaps("JASON GRANT · 2026").length === 1, "caps: a typed two-word name is reported");
check(typedCaps("AI UX B2B").length === 0, "caps: a run of short acronyms passes");

// 6. One door, several roles: the passphrase picks the deck, and an unlock opens only its own
// deck at its own company (US3, FR-007 to FR-010). The routes ask deckAccess (requireDeck) and
// the unlock handler asks matchPassphrase, so these are the rules the site applies.
if (registry) {
  const opens = (company, typed) => matchPassphrase(registry, company, typed)?.role ?? null;
  check(opens("example", "blue harbour") === "design-lead", "door: blue harbour opens design-lead");
  check(opens("example", "Blue-Harbour") === "design-lead", "door: the phrase is forgiving");
  check(opens("example", "R-0042") === "research-lead", "door: R-0042 opens research-lead");
  check(opens("example", "r42") === "research-lead", "door: r42 opens research-lead");
  check(opens("example", "#42") === "research-lead", "door: #42 opens research-lead");
  check(opens("example", "quiet orchard") === null, "door: a retired deck's phrase opens nothing");
  check(opens("example", "night ferry") === null, "door: another company's phrase opens nothing");
  check(opens("example", "") === null, "door: an empty passphrase opens nothing");
  check(opens("example-closed", "night ferry") === null, "door: a retired door opens nothing");
  check(opens("example-closed", "blue harbour") === null, "door: example's phrase at another door");
  check(opens("nobody", "blue harbour") === null, "door: an unknown company opens nothing");

  const jar = (cookies) => ({
    get: (name) => (name in cookies ? { value: cookies[name] } : undefined),
  });
  const lead = registry.companies.example.decks["design-lead"];
  const designUnlock = signUnlock("example", "design-lead", lead.generation);
  const holder = jar({ "deck_design-lead": designUnlock });
  check(
    deckAccess(registry, "example", "design-lead", holder).access === "ok",
    "access: a design-lead unlock opens design-lead",
  );
  check(
    deckAccess(registry, "example", "research-lead", holder).access === "locked",
    "access: a design-lead unlock must not open research-lead",
  );
  check(
    deckAccess(registry, "example", "research-lead", jar({ "deck_research-lead": designUnlock }))
      .access === "locked",
    "access: a design-lead unlock renamed to research-lead must not open it",
  );
  // A second company with a live design-lead deck, as if another company had the same role.
  const twin = {
    ...registry,
    companies: { ...registry.companies, "twin-co": registry.companies.example },
  };
  check(
    deckAccess(twin, "twin-co", "design-lead", holder).access === "locked",
    "access: an unlock copied to another company's path must fail its signature",
  );
  check(
    deckAccess(registry, "example", "design-lead", jar({})).access === "locked",
    "access: no cookie is locked",
  );
  check(
    deckAccess(registry, "example", "ops-lead", jar({ "deck_ops-lead": "x" })).access === "retired",
    "access: a retired deck is retired whatever the cookie",
  );
  check(
    deckAccess(registry, "example-closed", "generalist", jar({})).access === "retired",
    "access: a retired company's deck is retired",
  );
  check(
    deckAccess(registry, "example", "no-such-role", holder).access === "unknown",
    "access: an unknown role is unknown",
  );
}

// 7. Links out of a slide (US4, FR-019–FR-020): to the site, tagged and in a new tab; to
// anywhere else, untagged and in a new tab.
{
  const tag = (href, extra = "") => tagSiteLinks(`<a href="${href}"${extra}>x</a>`, "example");
  const TAGS = "utm_source=deck&amp;utm_campaign=example";
  check(
    tag("https://jasongrant.me") ===
      `<a href="/?${TAGS}" data-deck-exit="" target="_blank" rel="noopener">x</a>`,
    "links: the home page is tagged, site-relative and opens a new tab",
  );
  check(
    tag("https://jasongrant.me/work?x=1&amp;y=2#top") ===
      `<a href="/work?x=1&amp;y=2&amp;${TAGS}#top" data-deck-exit="" target="_blank" rel="noopener">x</a>`,
    "links: an existing query and fragment are kept",
  );
  check(
    tag("https://www.jasongrant.me/writing?utm_campaign=other").includes(
      `href="/writing?utm_campaign=example&amp;utm_source=deck"`,
    ),
    "links: www is the site, and an old campaign is replaced",
  );
  check(tag("/experience").includes(`href="/experience?${TAGS}"`), "links: site-relative paths");
  check(
    tag("https://example.com/a?b=1") ===
      `<a href="https://example.com/a?b=1" target="_blank" rel="noopener noreferrer">x</a>`,
    "links: another site is untagged and opens a new tab",
  );
  check(!tag("https://jasongrant.me.example.com").includes("utm_"), "links: a look-alike host");
  check(tag("#notes") === `<a href="#notes">x</a>`, "links: in-page anchors are left alone");
  check(
    tag("https://jasongrant.me", ' class="cta" style="color:red"').endsWith(
      ' data-deck-exit="" target="_blank" rel="noopener" class="cta" style="color:red">x</a>',
    ),
    "links: the link's own attributes are kept",
  );
  const closing = readFileSync(
    path.join(root, "example/design-lead/fixture/slides/links.html"),
    "utf8",
  );
  const out = tagSiteLinks(closing, "example");
  const anchors = out.match(/<a\b[^>]*>/g) ?? [];
  check(anchors.length >= 3, "links: the fixture's closing slide has its links");
  for (const a of anchors) {
    const site = /href="\//.test(a);
    check(
      site
        ? a.includes(TAGS) && a.includes('target="_blank"')
        : a.includes('target="_blank"') && !a.includes("utm_"),
      `links: fixture ${a}`,
    );
  }
}

// 8. Analytics values (US5, contracts/events.md): bands, never exact times; a channel from the
// allowed list only; the owner flag read exactly.
{
  const bands = [
    [0, "lt30s"],
    [29_999, "lt30s"],
    [30_000, "30s-2m"],
    [119_999, "30s-2m"],
    [120_000, "2-5m"],
    [299_999, "2-5m"],
    [300_000, "5-15m"],
    [899_999, "5-15m"],
    [900_000, "gt15m"],
    [7_200_000, "gt15m"],
  ];
  for (const [ms, band] of bands) check(timeBand(ms) === band, `events: ${ms} ms is ${band}`);
  check(viaFromCookies("a=1; deck_via=cv; b=2") === "cv", "events: via from the cookie");
  check(viaFromCookies("deck_via=linkedin") === "linkedin", "events: via linkedin");
  check(viaFromCookies("") === "direct", "events: no via is direct");
  check(viaFromCookies("deck_via=<script>") === "direct", "events: an unknown via is direct");
  check(viaFromCookies("xdeck_via=cv") === "direct", "events: only the exact cookie name");
  check(isOwner("jg_owner=1"), "events: the owner flag");
  check(isOwner("a=b; jg_owner=1; c=d"), "events: the owner flag among others");
  check(!isOwner("jg_owner=0"), "events: only 1 sets the owner flag");
  check(!isOwner("not_jg_owner=1"), "events: only the exact owner cookie name");
  check(!isOwner(""), "events: no cookies, no owner");
  check(isReservedCompany("owner"), "events: owner is not a company");
}

// 9. Films that start before they finish downloading (Jason, 2026-12-16): publishing moves an MP4's
// index ahead of its picture data. The test boxes are built by hand, so this needs no ffmpeg.
{
  const box = (type, extra = 0) => {
    const b = Buffer.alloc(8 + extra);
    b.writeUInt32BE(8 + extra, 0);
    b.write(type, 4, "ascii");
    return b;
  };
  const slow = Buffer.concat([box("ftyp", 8), box("mdat", 32), box("moov", 16)]);
  const quick = Buffer.concat([box("ftyp", 8), box("moov", 16), box("mdat", 32)]);
  check(moovAfterMdat(slow), "films: index after the picture data is found");
  check(!moovAfterMdat(quick), "films: index first is left alone");
  const film = readFileSync(path.join(root, "example/design-lead/media/687bac54ebc3.mp4"));
  check(!moovAfterMdat(film), "films: the fixture's film starts at once");
}

// 10. Caption files (FR-014f–FR-014l, research R15; added 2026-12-16).
{
  const refuses = (text, what) => {
    try {
      cleanCaptions(text, "check");
      check(false, `captions: ${what}`);
    } catch (e) {
      check(e instanceof ConvertError, `captions: ${what} (wrong error: ${e?.message})`);
    }
  };
  refuses("1\n00:00:00.000 --> 00:00:01.000\nHello", "a file without WEBVTT is refused");
  refuses("WEBVTT\n\n00:00:01 --> 00:00:02\nHello", "a cue without milliseconds is refused");
  refuses("WEBVTT\n\n00:00:02.000 --> 00:00:01.000\nHello", "a cue ending before it starts");
  refuses("WEBVTT\n\nNOTE only a note", "a file with no cues is refused");

  const clean = cleanCaptions(
    "\uFEFFWEBVTT\r\n\r\nNOTE private\r\nnotes\r\n\r\nSTYLE\r\n::cue { color: red }\r\n\r\n1\r\n00:00:00.500 --> 00:00:02.000\r\nIn February 2025, a team\r\n",
    "check",
  );
  check(clean.removed.notes === 1 && clean.removed.styles === 1, "captions: NOTE and STYLE go");
  check(!/NOTE|STYLE|private/.test(clean.text), "captions: nothing of a note or style is kept");
  check(clean.text.startsWith("WEBVTT\n\n1\n00:00:00.500"), "captions: cleaned text is WebVTT");
  check(clean.problems.length === 0 && clean.cues === 1, "captions: a good cue has no problems");

  const bad = cleanCaptions(
    [
      "WEBVTT",
      "",
      "00:00:00.000 --> 00:00:02.000",
      "One line",
      "two lines",
      "three lines",
      "",
      "00:02.000 --> 00:04.000 line:80%",
      "This line is much longer than forty-two characters",
      "",
      "00:04.000 --> 00:06.000",
      "In February twenty twenty-five",
      "",
      "00:06.000 --> 00:08.000",
      "<v Jason>PREPARED FOR ACME</v>",
    ].join("\n"),
    "check",
  ).problems.join(" | ");
  check(/more than 2 lines/.test(bad), "captions: a cue of three lines is reported (SC7)");
  check(/over 42 characters/.test(bad), "captions: a line over 42 characters is reported (SC7)");
  check(/spelled out/.test(bad), "captions: a number spelled out is reported (SC6)");
  check(/PREPARED FOR ACME/.test(bad), "captions: typed capitals are reported");
  check(
    !/over 42/.test(cleanCaptions("WEBVTT\n\n00:00.000 --> 00:01.000\n<i>Fine</i>", "c").problems),
    "captions: markup doesn't count towards a line's length",
  );

  // The bar under a film (Jason, 2026-12-16): reported when the slide has no room for it.
  check(!barCoversFilm("top:228px; height:513px"), "bar: room under a theme-slide film");
  check(barCoversFilm("top:0; left:0; height:1080px"), "bar: no room under a full-bleed film");
  check(!barCoversFilm("left:0"), "bar: a film placed some other way isn't reported");

  check(MEDIA_FILE_RE.test("68a99031121d.vtt"), "captions: .vtt is a media file");
  check(!OPEN_MEDIA_RE.test("68a99031121d.vtt"), "captions: caption files need the unlock");

  // The fixture's story film carries its captions, and the full-bleed film carries none.
  const dir = path.join(root, "example/design-lead/fixture");
  const manifest = JSON.parse(readFileSync(path.join(dir, "manifest.json"), "utf8"));
  const story = manifest.slides.find((s) => s.id === "story");
  const vtt = story?.captions?.story;
  check(Boolean(vtt) && manifest.media.some((m) => m.file === vtt), "captions: story's file");
  check(
    manifest.media.find((m) => m.file === vtt)?.contentType === "text/vtt; charset=utf-8",
    "captions: recorded as text/vtt",
  );
  const storyHtml = readFileSync(path.join(dir, "slides/story.html"), "utf8");
  check(
    storyHtml.includes(`data-film-captions="/deck/example/design-lead/media/${vtt}"`),
    "captions: the story film points at its file",
  );
  const filmHtml = readFileSync(path.join(dir, "slides/film.html"), "utf8");
  check(!filmHtml.includes("data-film-captions"), "captions: a film without captions has none");
  const text = readFileSync(path.join(root, "example/design-lead/media", vtt ?? "x"), "utf8");
  check(text.startsWith("WEBVTT") && !/NOTE/.test(text), "captions: the fixture's file is clean");

  // The manifest refuses captions for a film the slide doesn't have, or a file it doesn't carry.
  const tweak = (captions) =>
    assertManifest(
      {
        ...manifest,
        slides: manifest.slides.map((s) => (s.id === "story" ? { ...s, captions } : s)),
      },
      "example",
      "design-lead",
    );
  check(tweak({ story: vtt }) !== null, "captions: the manifest accepts its own captions");
  check(tweak({ other: vtt }) === null, "captions: a film that isn't on the slide is refused");
  check(tweak({ story: "000000000000.vtt" }) === null, "captions: a file not in media");
  check(tweak({ story: manifest.media[0].file }) === null, "captions: only .vtt files");
}

// 11. Lists in slides keep their markers, as in the artifact (2026-12-16): the site's reset.css
// takes them off every list, so slide-base.css must put them back, at the lowest weight.
{
  const base = readFileSync("src/components/company-deck/slide-base.css", "utf8");
  check(
    /:where\(section ul\)\s*\{\s*list-style:\s*disc/.test(base),
    "lists: slide bullets are restored",
  );
  check(
    /:where\(section ol\)\s*\{\s*list-style:\s*decimal/.test(base),
    "lists: slide numbers are restored",
  );
}

if (failures.length) {
  console.error(`check-decks: ${failures.length} failure(s)`);
  for (const f of failures) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log(
  "check-decks: passphrases, cookies, the fixture, routing, links, event values, captions and list markers are in order",
);
