import { ColophonPage } from "@/components/pages/ColophonPage";
import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata("en", "colophon");

export default function Colophon() {
  return <ColophonPage locale="en" />;
}
