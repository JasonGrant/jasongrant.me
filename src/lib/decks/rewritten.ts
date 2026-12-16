import { headers } from "next/headers";
import { notFound } from "next/navigation";

// The company-deck tree is reached only through the /deck rewrite in src/middleware.ts, which
// sets this header. A request that arrives any other way gets a 404 (research R1).
export async function assertRewritten(): Promise<void> {
  if ((await headers()).get("x-company-deck") !== "1") notFound();
}
