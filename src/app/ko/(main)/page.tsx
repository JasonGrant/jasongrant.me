import { HomePage } from "@/components/pages/HomePage";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata("ko", "home");

export default function Page() {
  return <HomePage locale="ko" />;
}
