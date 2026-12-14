import { BriefChrome } from "@/components/pages/BriefRoute";

export default async function KoreanStudyLayout({
  children,
  params,
}: { children: React.ReactNode; params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <BriefChrome slug={slug} locale="ko">
      {children}
    </BriefChrome>
  );
}
