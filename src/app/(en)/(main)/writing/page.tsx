import { WritingPage } from "@/components/pages/WritingPage";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata("en", "writing");

export default function Writing() {
  return <WritingPage locale="en" />;
}
