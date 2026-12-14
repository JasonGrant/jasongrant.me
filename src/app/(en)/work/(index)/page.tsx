import { WorkIndexPage } from "@/components/pages/WorkPages";
import { workMetadata } from "@/lib/workMetadata";

export const generateMetadata = () => workMetadata("/work", "en");

export default function Page() {
  return <WorkIndexPage locale="en" />;
}
