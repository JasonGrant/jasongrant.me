import { FullStudyRoute } from "@/components/pages/FullStudyRoute";
import { studyMetadata } from "@/lib/studyMetadata";

export const metadata = studyMetadata("/work/hi-marley/app-shell", "en");

export default function Page() {
  return <FullStudyRoute slug="app-shell" locale="en" />;
}
