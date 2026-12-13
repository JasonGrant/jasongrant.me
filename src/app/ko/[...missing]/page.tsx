import { notFound } from "next/navigation";

// A URL under /ko/… that matches no route (research R1).
export default function Missing() {
  notFound();
}
