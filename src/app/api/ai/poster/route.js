import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      ok: false,
      error:
        "Poster backend generation is not configured yet. Build this on top of Zoho Catalyst or another image service when ready.",
    },
    { status: 501 }
  );
}
