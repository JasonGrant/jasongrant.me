import { BriefRoute } from "@/components/pages/BriefRoute";
import { briefSlugs, studyMetadata } from "@/lib/studyMetadata";
import type { Metadata } from "next";

export function generateStaticParams() {
  return briefSlugs();
}

export async function generateMetadata({
  params,
}: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return studyMetadata(slug, "ko");
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <BriefRoute slug={slug} locale="ko" />;
}
