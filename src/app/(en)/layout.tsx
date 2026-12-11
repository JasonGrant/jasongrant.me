import "@/styles/globals.css";

import { RootShell } from "@/components/shell/RootShell";
import { baseMetadata } from "@/lib/metadata";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = baseMetadata("en");

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#15120D",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell locale="en">{children}</RootShell>;
}
