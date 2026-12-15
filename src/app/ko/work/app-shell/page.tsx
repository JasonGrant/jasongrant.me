import { FullStudyRoute } from "@/components/pages/FullStudyRoute";
import { studyMetadata } from "@/lib/studyMetadata";

export const metadata = studyMetadata("app-shell", "ko");

export default function Page() {
  return <FullStudyRoute slug="app-shell" locale="ko" />;
}
