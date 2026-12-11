// Shown for a miss inside the locale tree. The page text is in English because the locale
// is not known here; the client-rendered shell is the accepted trade-off (research R1).
import { NotFoundPage } from "@/components/chrome/NotFoundPage";

export default function NotFound() {
  return <NotFoundPage locale="en" />;
}
