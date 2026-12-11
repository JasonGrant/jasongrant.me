import type { WritingEntry } from "@/types/content";

const SUBSTACK = "https://mrjasongrant.substack.com";

// All published posts. Titles stay in English in every language. The month and year are
// formatted from `isoDate`; blurbs live in the message catalog under the post's slug.
// The 5 entries with `selected: true` appear on the homepage Selected Writing shelf and as
// the curated Selected list on /writing. All entries (selected and not) appear in the
// All-posts list on /writing, sorted descending by isoDate.
//
// When adding a new post: append to this array, set isoDate (YYYY-MM-DD) for
// correct sort, write a one-line blurb if you want it on the curated lists,
// and decide whether to mark it `selected: true` (which will demote a
// previously-selected post to keep the count at 5 — adjust the flags
// accordingly).
export const writing: WritingEntry[] = [
  {
    title: "I Shipped a Real Problem and Nobody Showed Up",
    isoDate: "2026-05-19",
    href: `${SUBSTACK}/p/i-shipped-a-real-problem-and-nobody`,
  },
  {
    title: "Your Org Chart Decides Your Speed",
    isoDate: "2026-05-01",
    href: `${SUBSTACK}/p/your-org-chart-decides-your-speed`,
    selected: true,
  },
  {
    title: "Execution Collapsed. Direction Didn't.",
    isoDate: "2026-04-15",
    href: `${SUBSTACK}/p/execution-collapsed-direction-didnt`,
    selected: true,
  },
  {
    title: "Experience Strategy",
    isoDate: "2026-03-15",
    href: `${SUBSTACK}/p/experience-strategy`,
  },
  {
    title: "We Don't Manage People — We Enable Them",
    isoDate: "2026-02-15",
    href: `${SUBSTACK}/p/we-dont-manage-people-we-enable-them`,
  },
  {
    title: "Taming Complexity in Your App",
    isoDate: "2026-01-15",
    href: `${SUBSTACK}/p/taming-complexity-in-your-app`,
  },
  {
    title: "Post-Figma Design: Real UI, Real Data",
    isoDate: "2025-07-15",
    href: `${SUBSTACK}/p/post-figma-design-real-ui-real-data`,
    selected: true,
  },
  {
    title: "Design Isn't Dead. It Just Needs to Split.",
    isoDate: "2025-07-08",
    href: `${SUBSTACK}/p/design-isnt-dead-it-just-needs-to`,
    selected: true,
  },
  {
    title: "Breaking Free from Micromanagement",
    isoDate: "2025-06-15",
    href: `${SUBSTACK}/p/breaking-free-from-micromanagement`,
  },
  {
    title: "Case Study: Contrast Checker",
    isoDate: "2025-05-15",
    href: `${SUBSTACK}/p/case-study-contrast-checker`,
  },
  {
    title: "Why Every Company Needs a UX Engineer",
    isoDate: "2024-10-15",
    href: `${SUBSTACK}/p/why-every-company-needs-a-ux-engineer`,
    selected: true,
  },
  {
    title: "Innovating Beyond User Data and Feedback",
    isoDate: "2024-09-15",
    href: `${SUBSTACK}/p/innovating-beyond-user-data-and-feedback`,
  },
  {
    title: "Mastering the Art of Balancing Paradoxes",
    isoDate: "2024-08-15",
    href: `${SUBSTACK}/p/mastering-the-art-of-balancing-paradoxes`,
  },
  {
    title: "Clarity of Thought and Clarity of Communication",
    isoDate: "2024-07-15",
    href: `${SUBSTACK}/p/clarity-of-thought-and-clarity-of`,
  },
  {
    title: "Building Future-Proof Component Libraries",
    isoDate: "2024-06-15",
    href: `${SUBSTACK}/p/building-future-proof-component-libraries`,
  },
  {
    title: "Unlocking the Secret to Becoming",
    isoDate: "2024-05-15",
    href: `${SUBSTACK}/p/unlocking-the-secret-to-becoming`,
  },
  {
    title: "The Silent Saboteur: How Avoiding…",
    isoDate: "2024-04-15",
    href: `${SUBSTACK}/p/the-silent-saboteur-how-avoiding`,
  },
  {
    title: "Your Velocity Is Dropping — Here's Why",
    isoDate: "2024-03-15",
    href: `${SUBSTACK}/p/your-velocity-is-droppingheres-why`,
  },
  {
    title: "Everyone Got Faster. Nothing Shipped Sooner.",
    isoDate: "2026-08-18",
    href: `${SUBSTACK}/p/everyone-got-faster-nothing-shipped`,
  },
  {
    title: "Scrappy Is No Longer Faster. It's Just Worse, on a Delay",
    isoDate: "2026-06-09",
    href: `${SUBSTACK}/p/scrappy-is-no-longer-faster-its-just`,
  },
];
