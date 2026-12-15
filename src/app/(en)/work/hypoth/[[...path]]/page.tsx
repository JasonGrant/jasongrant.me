import { WorkTreePage } from "@/components/pages/WorkPages";
import { treeMetadata, workTreeParams } from "@/lib/workMetadata";

type Props = { params: Promise<{ path?: string[] }> };

// An unknown path calls notFound() rather than setting `dynamicParams = false`, which would
// skip the styled 404 (feature 010, spike T002).
export const generateStaticParams = workTreeParams;

export async function generateMetadata({ params }: Props) {
  return treeMetadata((await params).path, "en");
}

export default async function Page({ params }: Props) {
  return <WorkTreePage path={(await params).path} locale="en" />;
}
