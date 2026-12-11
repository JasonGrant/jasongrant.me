import { ColophonPage } from "@/components/pages/ColophonPage";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata("ko", "colophon");

export default function Page() {
  return <ColophonPage locale="ko" />;
}
