import "@/styles/globals.css";

import { NotFoundPage } from "@/components/chrome/NotFoundPage";
import { RootShell } from "@/components/shell/RootShell";

// A URL that matches no route at all. The top layout has no <html>, so this renders the whole
// document, in English.
export default function NotFound() {
  return (
    <RootShell locale="en">
      <NotFoundPage locale="en" />
    </RootShell>
  );
}
