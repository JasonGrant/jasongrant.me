import { ChromeShell } from "@/components/shell/ChromeShell";

export default function KoreanMainLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <ChromeShell locale="ko">{children}</ChromeShell>;
}
