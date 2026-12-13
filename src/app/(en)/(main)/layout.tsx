import { ChromeShell } from "@/components/shell/ChromeShell";

export default function MainLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <ChromeShell locale="en">{children}</ChromeShell>;
}
