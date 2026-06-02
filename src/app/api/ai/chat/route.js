import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      ok: false,
      error:
        "Chat backend is not configured yet. Use /api/captions/generate or /api/seo/analyze for active AI routes.",
    },
    { status: 501 }
  );
}
