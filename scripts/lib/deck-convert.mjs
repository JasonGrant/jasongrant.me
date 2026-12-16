// Company decks (feature 012, research R8): turns a Claude slide artifact, exported to a folder,
// into the site's publish format. Used by scripts/deck-publish.mjs; never at runtime.
//
// The source folder, as a Claude session writes it (specs/012-company-decks/quickstart.md §3):
//   deck.json             the artifact's project/deck.json
//   deck.css              the artifact's project/deck.css (optional)
//   slides/<id>.html      one <section> per slide, as in the artifact
//   media/<blob id>.<ext> every /_blob/<id> the slides use, read with read_asset
//   captions/<film>.vtt   a WebVTT caption file per narrated film, named after the film (optional;
//                         made with the narration, outside the artifact; research R15)
//   artifact.json         { "artifact": "<url>", "artifactVersion": "<id>", "readAt": "<ISO>" }
//
// Everything in the source is treated as data. Slide markup passes an allowlist sanitizer;
// speaker notes are dropped (they are private); fonts must be ones the site hosts; films start
// muted with captions in the viewer, whatever the artifact says (FR-014). All caps are taken out, as on the rest of the site (010, `2f1ce02`):
// uppercase and small caps become the text as typed, and the wide tracking that went with them
// goes too. Text typed in capitals is left alone and reported, to fix in the artifact.

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdtempSync, readFileSync, readdirSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import sanitizeHtml from "sanitize-html";

export class ConvertError extends Error {}

/** The largest file Vercel's edge cache keeps (see mediaFor). */
export const EDGE_LIMIT_BYTES = 10_000_000;

/**
 * True when an MP4's index (moov) comes after its picture data (mdat), so a browser must download
 * the whole film before it can start. Reads only the top-level boxes.
 */
export function moovAfterMdat(bytes) {
  let i = 0;
  let sawMdat = false;
  while (i + 8 <= bytes.length) {
    let size = bytes.readUInt32BE(i);
    const type = bytes.toString("ascii", i + 4, i + 8);
    if (size === 1 && i + 16 <= bytes.length) size = Number(bytes.readBigUInt64BE(i + 8));
    if (size === 0) size = bytes.length - i;
    if (type === "mdat") sawMdat = true;
    if (type === "moov") return sawMdat;
    if (size < 8) return false;
    i += size;
  }
  return false;
}

/** Moves an MP4's index to the front without re-encoding. Returns the new file's path, or null. */
function fastStart(srcPath) {
  const out = path.join(mkdtempSync(path.join(tmpdir(), "deck-film-")), "film.mp4");
  const run = spawnSync(
    "ffmpeg",
    ["-v", "error", "-y", "-i", srcPath, "-c", "copy", "-movflags", "+faststart", out],
    { encoding: "utf8" },
  );
  return run.status === 0 && existsSync(out) ? out : null;
}

const SLIDE_ID_RE = /^[A-Za-z0-9_-]{1,64}$/;
const BLOB_RE = /\/_blob\/([A-Za-z0-9_-]{8,64})/g;

// The site's three typefaces, by the family names Claude's slide format uses.
const HOSTED = new Map([
  ["petrona", "var(--font-petrona)"],
  ["dm mono", "var(--font-dm-mono)"],
  ["funnel sans", "var(--font-funnel-sans)"],
]);
// Families that need no download: fallbacks and generic names stay as written.
const LOCAL = new Set(
  [
    "georgia",
    "arial",
    "helvetica",
    "helvetica neue",
    "times new roman",
    "times",
    "courier new",
    "courier",
    "menlo",
    "monaco",
    "consolas",
    "system-ui",
    "-apple-system",
    "blinkmacsystemfont",
    "ui-monospace",
    "ui-sans-serif",
    "ui-serif",
    "serif",
    "sans-serif",
    "monospace",
    "inherit",
  ].map((s) => s.toLowerCase()),
);

const MIME = {
  webp: "image/webp",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  svg: "image/svg+xml",
  mp4: "video/mp4",
};

const VTT_TYPE = "text/vtt; charset=utf-8";
/** SC7: at most two lines a cue, of about 42 characters. */
export const CAPTION_LINE_MAX = 42;
/** The bar under every film (pause, captions, sound), in slide pixels on a laptop (films.ts). */
export const FILM_BAR_PX = 80;

/** True when a film placed by `style` leaves too little room under it for its bar, which then
 *  covers the film's bottom edge. Unknown (no top and height in pixels) counts as room. */
export function barCoversFilm(style) {
  const px = (prop) => {
    const m = new RegExp(
      `(?:^|;)\\s*${prop}\\s*:\\s*(-?\\d+(?:\\.\\d+)?)(px)?\\s*(?:;|$)`,
      "i",
    ).exec(style ?? "");
    // Pixels, or a bare 0.
    return m && (m[2] || Number(m[1]) === 0) ? Number(m[1]) : null;
  };
  const top = px("top");
  const height = px("height");
  if (top === null || height === null) return false;
  return top + height + FILM_BAR_PX > 1080;
}
const CAPTION_LINES_MAX = 2;
// SC6: captions show numbers in written form. Words like these mean one was spelled out.
const SPOKEN_NUMBER =
  /\b(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|billion|percent)\b/i;
const TIMING =
  /^((?:\d{2,}:)?[0-5]\d:[0-5]\d\.\d{3})[ \t]+-->[ \t]+((?:\d{2,}:)?[0-5]\d:[0-5]\d\.\d{3})(?:[ \t].*)?$/;

function seconds(stamp) {
  const parts = stamp.split(":").map(Number);
  return parts.reduce((total, n) => total * 60 + n, 0);
}

/**
 * Checks and cleans one WebVTT caption file (FR-014j, research R15). Throws ConvertError if it
 * isn't WebVTT or a cue can't be read. Returns the cleaned text, what was removed, and problems
 * to fix where the captions are made: cues over two lines or 42 characters a line (SC7), numbers
 * spelled out (SC6) and text typed in capitals.
 */
export function cleanCaptions(raw, where) {
  const text = String(raw)
    .replace(/^\uFEFF/, "")
    .replace(/\r\n?/g, "\n");
  if (!/^WEBVTT(?:[ \t][^\n]*)?(?:\n|$)/.test(text)) {
    throw new ConvertError(`${where}: not a WebVTT file (it must start with "WEBVTT").`);
  }
  const blocks = text.split(/\n[ \t]*\n/).map((b) => b.replace(/^\n+|\s+$/g, ""));
  const kept = ["WEBVTT"];
  const removed = { notes: 0, styles: 0 };
  const long = [];
  const tall = [];
  const spoken = [];
  const caps = [];
  let cues = 0;
  for (const block of blocks.slice(1)) {
    if (!block) continue;
    if (/^NOTE(?:[ \t\n]|$)/.test(block)) {
      removed.notes++;
      continue;
    }
    if (/^STYLE(?:[ \t\n]|$)/.test(block)) {
      removed.styles++;
      continue;
    }
    if (/^REGION(?:[ \t\n]|$)/.test(block)) {
      kept.push(block);
      continue;
    }
    const lines = block.split("\n");
    const t = lines.findIndex((l) => l.includes("-->"));
    const timing = t >= 0 && t <= 1 ? TIMING.exec(lines[t].trim()) : null;
    if (!timing) {
      throw new ConvertError(`${where}: a cue can't be read ("${lines[0].slice(0, 60)}").`);
    }
    if (seconds(timing[2]) <= seconds(timing[1])) {
      throw new ConvertError(`${where}: the cue at ${timing[1]} ends before it starts.`);
    }
    cues++;
    const payload = lines.slice(t + 1).map((l) => l.replace(/<[^>]*>/g, "").trim());
    const at = timing[1];
    if (payload.length > CAPTION_LINES_MAX) tall.push(at);
    if (payload.some((l) => [...l].length > CAPTION_LINE_MAX)) long.push(at);
    if (payload.some((l) => SPOKEN_NUMBER.test(l))) spoken.push(at);
    for (const run of typedCaps(payload.join(" "))) caps.push(`${at} "${run.slice(0, 60)}"`);
    kept.push(block);
  }
  if (cues === 0) throw new ConvertError(`${where}: the caption file has no cues.`);
  const problems = [];
  const first = (list) =>
    list.length > 1 ? `${list.length} cues, first at ${list[0]}` : `the cue at ${list[0]}`;
  if (tall.length) problems.push(`${first(tall)}: more than ${CAPTION_LINES_MAX} lines`);
  if (long.length) {
    problems.push(`${first(long)}: a line over ${CAPTION_LINE_MAX} characters`);
  }
  if (spoken.length) {
    problems.push(`${first(spoken)}: a number spelled out; captions show it in figures`);
  }
  for (const c of caps) problems.push(`typed in capitals, left as typed: ${c}`);
  return { text: `${kept.join("\n\n")}\n`, cues, removed, problems };
}

function sniffExt(bytes) {
  const b = bytes;
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "png";
  if (b[0] === 0xff && b[1] === 0xd8) return "jpg";
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") return "webp";
  if (b.toString("ascii", 0, 3) === "GIF") return "gif";
  if (b.toString("ascii", 4, 8) === "ftyp") return "mp4";
  if (/^\s*(<\?xml|<svg)/.test(b.toString("utf8", 0, 200))) return "svg";
  return null;
}

/** "font-family: 'DM Mono', monospace" → "font-family: var(--font-dm-mono), monospace". */
export function rewriteFontFamily(value, where) {
  return value
    .split(",")
    .map((raw) => {
      const name = raw.trim().replace(/^['"]|['"]$/g, "");
      const key = name.toLowerCase();
      if (!name) return null;
      if (key.startsWith("var(")) return raw.trim();
      if (HOSTED.has(key)) return HOSTED.get(key);
      if (LOCAL.has(key)) return /\s/.test(name) ? `"${name}"` : name;
      throw new ConvertError(
        `${where}: the font "${name}" isn't hosted by the site. Use Petrona, DM Mono or Funnel Sans.`,
      );
    })
    .filter(Boolean)
    .join(", ");
}

const CAPS_DECL =
  /^\s*(?:text-transform\s*:\s*uppercase|font-variant(?:-caps)?\s*:[^;]*\b(?:all-)?(?:small|petite)-caps\b)/i;
const WIDE_TRACKING = /^\s*letter-spacing\s*:\s*\+?(?:\d*\.)?\d*[1-9]/i;

/** Takes all caps out of one declaration list: uppercase and small caps, and, in the same list,
 *  any positive letter-spacing that went with them. Returns the list and whether it changed. */
export function dropCaps(style) {
  const decls = style.split(";");
  if (!decls.some((d) => CAPS_DECL.test(d))) return { style, changed: false };
  const kept = decls.filter((d) => !CAPS_DECL.test(d) && !WIDE_TRACKING.test(d));
  return { style: kept.join(";").replace(/^\s*;\s*/, ""), changed: true };
}

/** Rewrites font families, takes out all caps (counted in `caps.n`, when given) and refuses
 *  url() in one style declaration list. */
export function rewriteStyle(style, where, caps) {
  if (/url\s*\(|expression\s*\(|@import/i.test(style)) {
    throw new ConvertError(`${where}: styles may not load anything (url(), @import).`);
  }
  const dropped = dropCaps(style);
  if (dropped.changed && caps) caps.n++;
  // A slide never needs touch-action, and on a phone it could take pinch zoom away (US6, FR-018).
  const zoomable = dropped.style
    .split(";")
    .filter((d) => !/^\s*touch-action\s*:/i.test(d))
    .join(";");
  return zoomable.replace(/font-family\s*:\s*([^;]+)/gi, (_m, v) => {
    return `font-family:${rewriteFontFamily(v.replace(/!important/i, "").trim(), where)}`;
  });
}

/**
 * Runs of two or more words typed in capitals ("JASON GRANT", "PREPARED FOR ACME"). A run made
 * only of short words ("AI UX") is taken for acronyms and passes.
 */
export function typedCaps(text) {
  return [...text.matchAll(/\b[A-Z][A-Z'’&-]+(?:[\s·•|/–—-]+[A-Z][A-Z'’&-]+)+\b/g)]
    .map((m) => m[0])
    .filter((run) => /[A-Z]{4,}/.test(run));
}

/** Scopes the deck's shared CSS to .company-deck. Plain rules only. */
export function scopeCss(css, caps) {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, "").trim();
  if (!text) return "";
  if (/@/.test(text))
    throw new ConvertError("deck.css: at-rules (@media, @import…) aren't supported.");
  const out = [];
  for (const chunk of text.split("}")) {
    if (!chunk.trim()) continue;
    const brace = chunk.indexOf("{");
    if (brace < 0 || chunk.indexOf("{", brace + 1) >= 0) {
      throw new ConvertError("deck.css: only plain rules are supported.");
    }
    const selectors = chunk
      .slice(0, brace)
      .split(",")
      .map((sel) => sel.trim())
      .filter(Boolean)
      .map((sel) => {
        if (sel === ":root" || sel === "body" || sel === "html") return ".company-deck";
        if (sel.startsWith(":root ") || sel.startsWith("body ")) {
          return `.company-deck ${sel.slice(sel.indexOf(" ") + 1)}`;
        }
        return `.company-deck ${sel}`;
      });
    const decls = rewriteStyle(chunk.slice(brace + 1).trim(), "deck.css", caps);
    out.push(`${selectors.join(",\n")} {\n  ${decls.replace(/;\s*/g, ";\n  ").trim()}\n}`);
  }
  return `${out.join("\n\n")}\n`;
}

function attrsOf(tag) {
  const attrs = {};
  for (const m of tag.matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
    if (m.index === 0) continue; // the tag name
    attrs[m[1]] = m[2] ?? m[3] ?? m[4] ?? "";
  }
  return attrs;
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function textOf(html) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

const SVG_TAGS = [
  "svg",
  "g",
  "path",
  "rect",
  "circle",
  "ellipse",
  "line",
  "polyline",
  "polygon",
  "defs",
  "linearGradient",
  "radialGradient",
  "stop",
  "clipPath",
  "title",
  "desc",
  "animate",
  "animateTransform",
  "set",
];
const SVG_ATTRS = [
  "viewBox",
  "xmlns",
  "width",
  "height",
  "fill",
  "fill-opacity",
  "fill-rule",
  "stroke",
  "stroke-width",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-dasharray",
  "stroke-opacity",
  "opacity",
  "d",
  "x",
  "y",
  "x1",
  "y1",
  "x2",
  "y2",
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
  "points",
  "transform",
  "offset",
  "stop-color",
  "stop-opacity",
  "gradientUnits",
  "gradientTransform",
  "clip-path",
  "preserveAspectRatio",
  "attributeName",
  "from",
  "to",
  "values",
  "dur",
  "begin",
  "repeatCount",
  "type",
];

function sanitize(html, where, caps) {
  return sanitizeHtml(html, {
    allowedTags: [
      "section",
      "div",
      "p",
      "h1",
      "h2",
      "h3",
      "ul",
      "ol",
      "li",
      "b",
      "i",
      "u",
      "strong",
      "em",
      "span",
      "br",
      "a",
      "img",
      "button",
      "table",
      "thead",
      "tbody",
      "tr",
      "th",
      "td",
      "hr",
      "pre",
      ...SVG_TAGS,
    ],
    allowedAttributes: {
      "*": ["style", "id", "class", "lang", "dir", "role", "aria-*"],
      a: ["href"],
      img: ["src", "alt", "width", "height", "loading", "decoding"],
      button: ["type", "data-film", "data-film-name", "data-film-captions"],
      th: ["colspan"],
      td: ["colspan"],
      ...Object.fromEntries(SVG_TAGS.map((t) => [t, SVG_ATTRS])),
    },
    allowedSchemes: ["https"],
    allowedSchemesAppliedToAttributes: ["href", "src"],
    allowProtocolRelative: false,
    parser: { lowerCaseTags: false, lowerCaseAttributeNames: false },
    transformTags: {
      "*": (tagName, attribs) => {
        if (attribs.style) attribs.style = rewriteStyle(attribs.style, where, caps);
        return { tagName, attribs };
      },
    },
  });
}

/** Read a source folder and return the publish bundle. Throws ConvertError on anything unsafe. */
export function convertDeck({ sourceDir, company, role }) {
  const deckJsonPath = path.join(sourceDir, "deck.json");
  if (!existsSync(deckJsonPath)) throw new ConvertError(`No deck.json in ${sourceDir}`);
  const deck = JSON.parse(readFileSync(deckJsonPath, "utf8"));
  if ((deck.size ?? "16:9") !== "16:9") throw new ConvertError("Only 16:9 decks are supported.");

  const slideDir = path.join(sourceDir, "slides");
  const files = existsSync(slideDir)
    ? readdirSync(slideDir)
        .filter((f) => f.endsWith(".html"))
        .map((f) => f.slice(0, -5))
    : [];
  const order = Array.isArray(deck.order) ? deck.order : [];
  const ids = [...order, ...files.filter((f) => !order.includes(f)).sort()];
  if (ids.length === 0) throw new ConvertError("The deck has no slides.");

  const mediaDir = path.join(sourceDir, "media");
  const mediaFiles = existsSync(mediaDir) ? readdirSync(mediaDir) : [];
  const media = new Map(); // blob id → { file, sha256, contentType, bytes, srcPath }
  const filmChanges = []; // films rearranged to start sooner, for the report
  const filmFixes = []; // films that couldn't be, to fix by hand
  const mediaFor = (blobId, where) => {
    if (media.has(blobId)) return media.get(blobId);
    const name = mediaFiles.find((f) => f === blobId || f.startsWith(`${blobId}.`));
    if (!name) throw new ConvertError(`${where}: /_blob/${blobId} has no file in media/.`);
    let srcPath = path.join(mediaDir, name);
    let bytes = readFileSync(srcPath);
    // A film that can't start until fully downloaded is rearranged, losslessly, so it can.
    if (bytes.toString("ascii", 4, 8) === "ftyp" && moovAfterMdat(bytes)) {
      const fixed = fastStart(srcPath);
      if (fixed) {
        srcPath = fixed;
        bytes = readFileSync(fixed);
        filmChanges.push({
          slide: where,
          what: "film rearranged to start playing sooner (same picture)",
        });
      } else {
        filmFixes.push({
          slide: where,
          what: "a film can't start until fully downloaded; install ffmpeg and publish again",
        });
      }
    }
    const ext = (name.includes(".") ? name.slice(name.lastIndexOf(".") + 1) : sniffExt(bytes))
      ?.toLowerCase()
      .replace("jpeg", "jpg");
    if (!ext || !MIME[ext])
      throw new ConvertError(`${where}: /_blob/${blobId} isn't an image or MP4.`);
    // Vercel's edge keeps files up to about 10 MB (measured 2026-12-16: 9.9 MB cached, 10.2 MB
    // not). A bigger film still plays, but every reader fetches it from Washington.
    if ((ext === "mp4" || ext === "gif") && bytes.length > EDGE_LIMIT_BYTES) {
      filmFixes.push({
        slide: where,
        what: `a ${ext === "gif" ? "GIF" : "film"} of ${(bytes.length / 1e6).toFixed(1)} MB: over 10 MB it isn't kept near the reader; shorten or compress it`,
      });
    }
    const sha256 = createHash("sha256").update(bytes).digest("hex");
    const entry = {
      file: `${sha256.slice(0, 12)}.${ext}`,
      sha256,
      contentType: MIME[ext],
      bytes: statSync(srcPath).size,
      srcPath,
    };
    media.set(blobId, entry);
    return entry;
  };
  const mediaUrl = (entry) => `/deck/${company}/${role}/media/${entry.file}`;

  // Caption files, named after the film they caption (research R15).
  const captionDir = path.join(sourceDir, "captions");
  const captionFiles = existsSync(captionDir)
    ? readdirSync(captionDir).filter((f) => !f.startsWith("."))
    : [];
  for (const f of captionFiles) {
    if (!/^[A-Za-z0-9_-]{1,64}\.vtt$/.test(f)) {
      throw new ConvertError(`captions/${f}: caption files are named <film>.vtt.`);
    }
  }
  const captionsUsed = new Set();
  const captionNotes = [];
  const captionFor = (film, slideId) => {
    const name = `${film}.vtt`;
    if (!captionFiles.includes(name)) {
      captionNotes.push({
        slide: slideId,
        what: `the film "${film}" has no caption file (captions/${name}); a narrated film needs one`,
      });
      return null;
    }
    captionsUsed.add(name);
    const where = `captions/${name}`;
    const cleaned = cleanCaptions(readFileSync(path.join(captionDir, name), "utf8"), where);
    if (cleaned.removed.notes || cleaned.removed.styles) {
      const count = (n, kind) => (n === 1 ? `a ${kind} block` : `${n} ${kind} blocks`);
      const parts = [];
      if (cleaned.removed.notes) parts.push(count(cleaned.removed.notes, "NOTE"));
      if (cleaned.removed.styles) parts.push(count(cleaned.removed.styles, "STYLE"));
      removed.push({ slide: slideId, what: `${where}: ${parts.join(" and ")} removed` });
    }
    for (const problem of cleaned.problems) {
      captionNotes.push({ slide: slideId, what: `${where}: ${problem}` });
    }
    const bytes = Buffer.from(cleaned.text, "utf8");
    const sha256 = createHash("sha256").update(bytes).digest("hex");
    const key = `captions:${sha256}`;
    if (!media.has(key)) {
      media.set(key, {
        file: `${sha256.slice(0, 12)}.vtt`,
        sha256,
        contentType: VTT_TYPE,
        bytes: bytes.length,
        body: bytes,
      });
    }
    return media.get(key);
  };

  const removed = [];
  const toFix = []; // things to fix in the artifact; nothing is changed for them
  const slides = [];
  let first = true;

  for (const id of ids) {
    if (!SLIDE_ID_RE.test(id) || id === "media") {
      throw new ConvertError(`Slide id "${id}" can't be used in an address.`);
    }
    const file = path.join(slideDir, `${id}.html`);
    if (!existsSync(file)) throw new ConvertError(`Slide "${id}" is in the order but has no file.`);
    let html = readFileSync(file, "utf8").trim();
    const where = `slide "${id}"`;

    const open = /^<section\b[^>]*>/i.exec(html);
    if (!open || !/<\/section>\s*$/i.test(html)) {
      throw new ConvertError(`${where}: expected exactly one <section>.`);
    }
    if (/\shidden(\s|=|>)/i.test(open[0])) {
      removed.push({ slide: id, what: "slide skipped: it is hidden in the artifact" });
      continue;
    }
    if (/<x-(embed|shape|icon|connector)\b/i.test(html)) {
      const what = /<x-(embed|shape|icon|connector)\b/i.exec(html)[0].slice(1);
      throw new ConvertError(
        `${where}: <${what}> isn't supported on the site. Use an image instead.`,
      );
    }
    if (/data-artifact=/i.test(html))
      throw new ConvertError(`${where}: live artifacts aren't supported.`);

    const notes = (html.match(/<aside\b[\s\S]*?<\/aside>/gi) ?? []).length;
    if (notes) {
      html = html.replace(/<aside\b[\s\S]*?<\/aside>/gi, "");
      removed.push({ slide: id, what: "speaker notes" });
    }
    for (const [re, what] of [
      [/<script\b/gi, "script"],
      [/<iframe\b/gi, "iframe"],
      [/<object\b/gi, "object"],
      [/<canvas\b/gi, "canvas"],
      [/\son[a-z]+\s*=/gi, "event handler attribute"],
      [/javascript:/gi, "javascript: link"],
      [/data-crop=/gi, "picture crop (data-crop); the picture shows uncropped"],
    ]) {
      const n = (html.match(re) ?? []).length;
      if (n) removed.push({ slide: id, what: `${what} ×${n}` });
    }

    // Films: <img data-video=…> → a button holding the still, which the viewer swaps for a
    // player that starts muted with captions (research R8.4, R10). The artifact's start setting
    // is ignored: every film starts the same way (FR-014).
    const films = [];
    const captions = {};
    html = html.replace(/<img\b[^>]*\bdata-video=[^>]*>/gi, (tag) => {
      const a = attrsOf(tag);
      const video = /\/_blob\/([A-Za-z0-9_-]+)/.exec(a["data-video"] ?? "");
      const still = /\/_blob\/([A-Za-z0-9_-]+)/.exec(a["data-video-still"] ?? a.src ?? "");
      if (!video || !still) throw new ConvertError(`${where}: a film needs /_blob/ addresses.`);
      const name = films.length ? `${id}-${films.length + 1}` : id;
      films.push(name);
      const label = a.alt ? `Play film: ${a.alt}` : "Play film";
      const style = `${a.style ?? ""}; padding:0; border:0; background:none; cursor:pointer`;
      const filmUrl = mediaUrl(mediaFor(video[1], where));
      const stillUrl = mediaUrl(mediaFor(still[1], where));
      const caption = captionFor(name, id);
      if (barCoversFilm(a.style)) {
        toFix.push({
          slide: id,
          what: `the film "${name}" has no room under it for its ${FILM_BAR_PX}px bar (pause, captions, sound), so the bar covers the film's bottom edge; leave ${FILM_BAR_PX}px below it`,
        });
      }
      if (caption) captions[name] = caption.file;
      return [
        `<button type="button" class="deck-film" data-film="${filmUrl}"`,
        caption ? ` data-film-captions="${mediaUrl(caption)}"` : "",
        ` data-film-name="${esc(name)}" aria-label="${esc(label)}" style="${esc(style)}">`,
        `<img src="${stillUrl}" alt="" style="display:block; width:100%; height:100%; object-fit:cover">`,
        "</button>",
      ].join("");
    });

    // Pictures: /_blob/<id> → the deck's protected media address.
    html = html.replace(BLOB_RE, (_m, blobId) => mediaUrl(mediaFor(blobId, where)));
    if (/src\s*=\s*["']?project\//i.test(html)) {
      throw new ConvertError(
        `${where}: pictures from a design system folder must be uploaded to the artifact.`,
      );
    }

    const caps = { n: 0 };
    html = sanitize(html, where, caps);
    if (caps.n) {
      removed.push({
        slide: id,
        what: `all caps taken out in ${caps.n} ${caps.n === 1 ? "place" : "places"}`,
      });
    }
    for (const run of typedCaps(textOf(html))) {
      toFix.push({ slide: id, what: `typed in capitals, left as typed: "${run.slice(0, 80)}"` });
    }

    // Size every picture up front (no layout shift) and load all but the first slide's lazily.
    html = html.replace(/<img\b([^>]*)>/gi, (tag, rest) => {
      const a = attrsOf(tag);
      let extra = "";
      const w = /(?:^|;)\s*width\s*:\s*(\d+)px/i.exec(a.style ?? "");
      const h = /(?:^|;)\s*height\s*:\s*(\d+)px/i.exec(a.style ?? "");
      if (!a.width && w) extra += ` width="${w[1]}"`;
      if (!a.height && h) extra += ` height="${h[1]}"`;
      if (!a.loading && !first) extra += ' loading="lazy"';
      if (!a.decoding) extra += ' decoding="async"';
      if (a.alt === undefined) {
        removed.push({ slide: id, what: 'a picture with no description; given alt=""' });
        extra += ' alt=""';
      }
      return `<img${rest.replace(/\s*\/$/, "")}${extra}>`;
    });

    const heading = /<h([123])\b[^>]*>([\s\S]*?)<\/h\1>/i.exec(html);
    const title = (heading ? textOf(heading[2]) : "") || id;
    slides.push({
      id,
      title: title.slice(0, 300),
      films,
      ...(Object.keys(captions).length ? { captions } : {}),
      html: `${html}\n`,
    });
    first = false;
  }

  if (slides.length === 0) throw new ConvertError("Every slide is hidden.");
  for (const f of captionFiles) {
    if (!captionsUsed.has(f)) {
      captionNotes.push({ slide: "captions", what: `captions/${f} names no film in the deck` });
    }
  }

  const cssPath = path.join(sourceDir, "deck.css");
  const cssCaps = { n: 0 };
  const css = existsSync(cssPath) ? scopeCss(readFileSync(cssPath, "utf8"), cssCaps) : "";
  if (cssCaps.n) {
    removed.push({
      slide: "deck.css",
      what: `all caps taken out in ${cssCaps.n} ${cssCaps.n === 1 ? "rule" : "rules"}`,
    });
  }

  const artifactPath = path.join(sourceDir, "artifact.json");
  const source = existsSync(artifactPath)
    ? JSON.parse(readFileSync(artifactPath, "utf8"))
    : { artifact: "unknown", artifactVersion: "unknown", readAt: new Date().toISOString() };

  return {
    title: typeof deck.title === "string" ? deck.title : "",
    slides,
    css,
    media: [...media.values()],
    source: {
      artifact: String(source.artifact ?? "unknown"),
      artifactVersion: String(source.artifactVersion ?? "unknown"),
      readAt: String(source.readAt ?? new Date().toISOString()),
    },
    report: {
      removed: [...removed, ...filmChanges],
      notes: [...toFix, ...filmFixes, ...captionNotes],
    },
  };
}
