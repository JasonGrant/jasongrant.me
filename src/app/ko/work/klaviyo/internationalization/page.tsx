import { FullStudyRoute } from "@/components/pages/FullStudyRoute";
import { studyMetadata } from "@/lib/studyMetadata";

export const metadata = studyMetadata("/work/klaviyo/internationalization", "ko");

export default function Page() {
  return <FullStudyRoute slug="internationalization" locale="ko" />;
}
