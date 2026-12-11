import { ExperiencePage } from "@/components/pages/ExperiencePage";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata("ko", "experience");

export default function Page() {
  return <ExperiencePage locale="ko" />;
}
