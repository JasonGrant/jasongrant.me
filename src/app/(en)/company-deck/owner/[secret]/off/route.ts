import { ownerResponse } from "@/lib/decks/owner";
import type { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

// GET /deck/owner/<secret>/off: clear the owner flag (src/lib/decks/owner.ts).
export async function GET(req: NextRequest, { params }: { params: Promise<{ secret: string }> }) {
  return ownerResponse(req, (await params).secret, false);
}
