import { NextResponse } from "next/server";
import { createLead } from "@/lib/leads";

export async function POST(request) {
  try {
    const body = await request.json();

    if (!body?.name) {
      return NextResponse.json(
        { error: "Lead name is required." },
        { status: 400 }
      );
    }

    const lead = await createLead(body);

    return NextResponse.json(
      {
        ok: true,
        lead,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error.message || "Unable to create lead in Zoho Creator.",
      },
      { status: 500 }
    );
  }
}
