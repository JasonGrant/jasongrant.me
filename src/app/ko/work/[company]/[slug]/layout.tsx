import { BriefChrome } from "@/components/pages/BriefRoute";

export default async function KoreanStudyLayout({
  children,
  params,
}: { children: React.ReactNode; params: Promise<{ company: string; slug: string }> }) {
  const { company, slug } = await params;
  return (
    <BriefChrome company={company} slug={slug} locale="ko">
      {children}
    </BriefChrome>
  );
}
