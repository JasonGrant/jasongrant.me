import "@/components/work/replica/replica-tokens.css";
import { StudyChrome } from "@/components/pages/StudyRoute";

export default async function KoreanStudyLayout({
  children,
  params,
}: { children: React.ReactNode; params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <StudyChrome slug={slug} locale="ko">
      {children}
    </StudyChrome>
  );
}
