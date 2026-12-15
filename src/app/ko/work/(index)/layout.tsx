import { WorkIndexChrome } from "@/components/pages/WorkPages";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <WorkIndexChrome locale="ko">{children}</WorkIndexChrome>;
}
