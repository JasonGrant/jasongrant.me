import { WorkTreeChrome } from "@/components/pages/WorkPages";

type Props = { children: React.ReactNode; params: Promise<{ path?: string[] }> };

export default async function Layout({ children, params }: Props) {
  return (
    <WorkTreeChrome path={(await params).path} locale="ko">
      {children}
    </WorkTreeChrome>
  );
}
