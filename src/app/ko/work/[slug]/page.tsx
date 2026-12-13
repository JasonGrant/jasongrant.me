import { StudyRoute } from "@/components/pages/StudyRoute";
import { studyMetadata, studySlugs } from "@/lib/studyMetadata";
import type { Metadata } from "next";

export function generateStaticParams() {
  return studySlugs();
}

export async function generateMetadata({
  params,
}: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return studyMetadata(slug, "ko");
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <StudyRoute slug={slug} locale="ko" />;
}
