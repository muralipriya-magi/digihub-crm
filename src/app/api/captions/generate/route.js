import { NextResponse } from "next/server";
import { generateCaptions } from "@/lib/ai";

export async function POST(request) {
  try {
    const body = await request.json();

    if (!body?.topic && !body?.keywords) {
      return NextResponse.json(
        { ok: false, error: "Topic or keywords are required to generate captions." },
        { status: 400 }
      );
    }

    const result = await generateCaptions(body);

    return NextResponse.json({
      ok: true,
      ...result,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error.message || "Unable to generate captions at this time.",
      },
      { status: 500 }
    );
  }
}
