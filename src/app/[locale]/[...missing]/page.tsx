import { notFound } from "next/navigation";

// Any URL under a prefix that has no page yet (or a prefix that is not a locale) ends here
// and gets the styled 404 from ../not-found.tsx. Spike for T002; T009 mounts the real routes
// beside it, and static routes always win over this catch-all.
export default function Missing() {
  notFound();
}
