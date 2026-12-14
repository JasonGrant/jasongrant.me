import { BriefRoute } from "@/components/pages/BriefRoute";
import { briefSlugs, studyMetadata } from "@/lib/studyMetadata";
import type { Metadata } from "next";

// Not `dynamicParams = false`: a miss on that setting skips not-found.tsx and shows the
// unstyled default now that the app has two root layouts (feature 010, spike T002). The
// route calls notFound() for an unknown slug.
export function generateStaticParams() {
  return briefSlugs();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return studyMetadata(slug, "en");
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <BriefRoute slug={slug} locale="en" />;
}
