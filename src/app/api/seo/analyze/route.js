import { NextResponse } from "next/server";
import { analyzeSeo } from "@/lib/ai";

export async function POST(request) {
  try {
    const body = await request.json();

    if (!body?.url) {
      return NextResponse.json(
        { ok: false, error: "Website URL is required." },
        { status: 400 }
      );
    }

    const analysis = await analyzeSeo(body);

    return NextResponse.json({
      ok: true,
      analysis,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error.message || "Unable to analyze SEO at this time.",
      },
      { status: 500 }
    );
  }
}
