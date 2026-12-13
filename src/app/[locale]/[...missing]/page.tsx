import { notFound } from "next/navigation";

// A URL under /{locale}/… that matches no route. Next skips every not-found.tsx when
// `dynamicParams = false` misses, so this explicit call keeps the styled 404 (research R1).
export default function Missing() {
  notFound();
}
