import { HomePage } from "@/components/pages/HomePage";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata("en", "home");

export default function Home() {
  return <HomePage locale="en" />;
}
