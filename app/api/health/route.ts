import { NextResponse } from "next/server";
import { healthCheck } from "@/lib/store";

export const dynamic = "force-dynamic";

// GET /api/health -> shows which storage is active and whether it connects.
// Goes through lib/store.ts so there is only ONE MongoDB connection pool in the app.
export async function GET() {
  try {
    return NextResponse.json(await healthCheck());
  } catch (err) {
    return NextResponse.json(
      { backend: "mongodb", connected: false, error: err instanceof Error ? err.message : "unknown error" },
      { status: 503 }
    );
  }
}