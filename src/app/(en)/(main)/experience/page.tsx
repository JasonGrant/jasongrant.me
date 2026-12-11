import { ExperiencePage } from "@/components/pages/ExperiencePage";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata("en", "experience");

export default function Experience() {
  return <ExperiencePage locale="en" />;
}
