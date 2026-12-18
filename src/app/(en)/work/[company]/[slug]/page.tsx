import { BriefRoute } from "@/components/pages/BriefRoute";
import { briefSlugs, studyMetadata } from "@/lib/studyMetadata";
import type { Metadata } from "next";

type Props = { params: Promise<{ company: string; slug: string }> };

// Not `dynamicParams = false`: a miss on that setting skips not-found.tsx and shows the
// unstyled default now that the app has two root layouts (feature 010, spike T002). The
// route calls notFound() for an unknown company or slug.
export function generateStaticParams() {
  return briefSlugs();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { company, slug } = await params;
  return studyMetadata(`/work/${company}/${slug}`, "en");
}

export default async function Page({ params }: Props) {
  const { company, slug } = await params;
  return <BriefRoute company={company} slug={slug} locale="en" />;
}
