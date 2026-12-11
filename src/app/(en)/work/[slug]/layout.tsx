import "@/components/work/replica/replica-tokens.css";
import { StudyChrome } from "@/components/pages/StudyRoute";

// Case-study routes reuse the primary site chrome (TopBar wordmark + ⌘K + portrait, LeftRail
// jump-nav, CommandPalette, Footer, BackgroundFX) so a study reads as part of jasongrant.me,
// not a detached page. The section rail is derived from the study's prose spine; this layout
// owns the slug, which is what lets the rail be content-driven.
export default async function WorkStudyLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <StudyChrome slug={slug} locale="en">
      {children}
    </StudyChrome>
  );
}
