import { createHash } from "node:crypto";

// Ask Jason widget, private mode (feature 009). In "private" the public sees no
// widget and a browser holding Jason's preview key sees it (see
// src/components/ask/keyGate.ts). Only the SHA-256 digest of the key reaches the
// client, here, at build time; the secret itself is read from the environment, never
// committed, never logged and never put in the bundle. Rotating the variable and
// redeploying makes every previously armed browser stop matching.
const env = {};

// With the widget on or private it must know where the chat API lives. Without this the client
// would fall back to an empty base and call this site's own origin, which fails in a confusing
// way. Failing the build is the loud version of the same rule as the secret below, and it keeps
// the last good deployment serving (set it to https://api.jasongrant.me, or "standin" locally).
const askMode = process.env.NEXT_PUBLIC_ASK_JASON;
if ((askMode === "on" || askMode === "private") && !process.env.NEXT_PUBLIC_ASK_JASON_API) {
  throw new Error(
    "NEXT_PUBLIC_ASK_JASON_API is required when NEXT_PUBLIC_ASK_JASON is on or private (https://api.jasongrant.me)",
  );
}

if (process.env.NEXT_PUBLIC_ASK_JASON === "private") {
  const secret = process.env.ASK_JASON_PREVIEW_SECRET ?? "";
  if (secret.length < 32) {
    throw new Error(
      "ASK_JASON_PREVIEW_SECRET is required in private mode (at least 32 characters)",
    );
  }
  env.NEXT_PUBLIC_ASK_JASON_KEY_HASH = createHash("sha256").update(secret).digest("hex");
}

// Company decks (feature 012). DECK_STORE picks where decks are read from: "blob" (the private
// store, production), "fixture" (the fictional example company in this repo, for development and
// CI) or unset (no decks: every door is the neutral one). The fixture must never be what
// production serves, and the blob store needs real secrets. Neither secret is ever printed.
const deckStore = process.env.DECK_STORE;
if (process.env.VERCEL_ENV === "production" && deckStore === "fixture") {
  throw new Error("DECK_STORE=fixture is for development and CI only, never production");
}
if (deckStore === "blob") {
  if ((process.env.DECK_COOKIE_SECRET ?? "").length < 32) {
    throw new Error("DECK_COOKIE_SECRET is required with DECK_STORE=blob (at least 32 characters)");
  }
  if ((process.env.DECK_OWNER_SECRET ?? "").length < 24) {
    throw new Error("DECK_OWNER_SECRET is required with DECK_STORE=blob (at least 24 characters)");
  }
  if (
    !process.env.BLOB_READ_WRITE_TOKEN ||
    !(process.env.DECK_BLOB_BASE || process.env.BLOB_STORE_ID)
  ) {
    throw new Error(
      "DECK_STORE=blob needs the Blob store connected to the project (BLOB_READ_WRITE_TOKEN and BLOB_STORE_ID)",
    );
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    viewTransition: true,
    optimizeCss: true,
    // Puts each page's styles in the page. They were five files that had to arrive before
    // anything could paint (feature 011).
    inlineCss: true,
    // Off, or the build merges unrelated styles into shared files: the long studies' styles ended up
    // on every short one. With the styles in the page, the number of files doesn't matter.
    cssChunking: false,
  },
  // AVIF first, WebP for browsers without it (feature 011, plan decision D5).
  // The Korean fonts are display: optional, so they are only used when they come straight from the
  // browser's cache. Their addresses carry a hash (scripts/build-ko-fonts.mjs), so they can stay.
  headers: async () => [
    {
      source: "/fonts/ko/:file*",
      has: [{ type: "query", key: "v" }],
      headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
    },
  ],
  images: { formats: ["image/avif", "image/webp"] },
  // /work is not a page: it leads to Experience, where each role carries its studies (feature
  // 013, contracts/routes.md). The only redirect the feature adds; old flat study addresses
  // (/work/<slug>) are left to 404 by Jason's decision.
  redirects: async () => [
    { source: "/work", destination: "/experience", permanent: true },
    {
      source: "/:locale(fr|de|es|pt|it|ko)/work",
      destination: "/:locale/experience",
      permanent: true,
    },
  ],
  env,
};

export default nextConfig;
