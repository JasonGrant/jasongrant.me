import { WritingPage } from "@/components/pages/WritingPage";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata("ko", "writing");

export default function Page() {
  return <WritingPage locale="ko" />;
}
