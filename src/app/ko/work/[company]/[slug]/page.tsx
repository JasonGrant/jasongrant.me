import { BriefRoute } from "@/components/pages/BriefRoute";
import { briefSlugs, studyMetadata } from "@/lib/studyMetadata";
import type { Metadata } from "next";

type Props = { params: Promise<{ company: string; slug: string }> };

export function generateStaticParams() {
  return briefSlugs();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { company, slug } = await params;
  return studyMetadata(`/work/${company}/${slug}`, "ko");
}

export default async function Page({ params }: Props) {
  const { company, slug } = await params;
  return <BriefRoute company={company} slug={slug} locale="ko" />;
}
