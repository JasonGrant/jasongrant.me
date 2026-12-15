import type { ImageRef, VideoRef } from "@/content/work/types";

// The Olllo page's structure. Its words are in the catalog under workSection.olllo.

const SCREENS = "/work/hypoth/olllo/screens";
const SLIDES = "/work/hypoth/olllo/slides";

/** Real screens of Jason's own product, with an invented account in them. */
export const ollloScreens: readonly ImageRef[] = [
  { id: "weekly-reflection", src: `${SCREENS}/weekly-reflection.webp`, width: 1600, height: 1380 },
  {
    id: "star-accomplishment",
    src: `${SCREENS}/star-accomplishment.webp`,
    width: 1600,
    height: 1378,
  },
  { id: "career-goals", src: `${SCREENS}/career-goals.webp`, width: 1600, height: 1376 },
];

/** The campaign, without the two slides that invited people to join the waitlist: the product
 *  is closed, so nothing here may offer it (FR-014). */
export const ollloSlides: readonly ImageRef[] = [
  "mission",
  "big-growth",
  "42-percent",
  "your-work",
  "quarter-ends",
  "pop-quiz",
  "tip-reflect-weekly",
  "good-manager",
  "employee-first-1",
  "employee-first-2",
  "founder-1",
  "founder-2",
  "founder-3",
  "olllo-map-1",
  "olllo-map-2",
  "olllo-map-3",
  "olllo-map-4",
  "olllo-map-5",
  "visible-goals-1",
  "visible-goals-2",
  "visible-goals-3",
  "fades",
].map((id) => ({ id, src: `${SLIDES}/${id}.webp`, width: 1200, height: 1200 }));

/** Set when Jason supplies the original file (task T030). The section is absent until then. */
export const ollloVideo: VideoRef | null = null;
