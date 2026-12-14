import type { ImageRef } from "@/content/work/types";

// The Wren page's structure. Its words are in the catalog under workSection.wren.
// Real screens of Jason's own product. The saved articles and the sign-in pages are left out, and
// the player's episode titles, which came from other people's articles, are blanked (FR-015).
export const wrenScreens: readonly ImageRef[] = [
  "queue-empty",
  "player",
  "tone",
  "voice",
  "format-time",
].map((id) => ({
  id,
  src: `/work/hypoth/wren/screens/${id}.webp`,
  width: 760,
  height: 1652,
}));
