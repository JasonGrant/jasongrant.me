import { FullStudyRoute } from "@/components/pages/FullStudyRoute";
import { studyMetadata } from "@/lib/studyMetadata";

export const metadata = studyMetadata("internationalization", "en");

export default function Page() {
  return <FullStudyRoute slug="internationalization" locale="en" />;
}
