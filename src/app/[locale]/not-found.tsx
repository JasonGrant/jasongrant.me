import { NotFoundFromContext } from "@/components/chrome/NotFoundContext";

// Shown for a miss inside the locale tree, in that tree's language: a not-found page is given
// no params, so the layout above it supplies the words.
export default function NotFound() {
  return <NotFoundFromContext />;
}
