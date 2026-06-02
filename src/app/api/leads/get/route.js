import { NextResponse } from "next/server";
import { buildLeadStats, fetchLeads } from "@/lib/leads";

export async function GET() {
  try {
    const leads = await fetchLeads();

    return NextResponse.json({
      ok: true,
      leads,
      stats: buildLeadStats(leads),
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error.message || "Unable to fetch leads from Zoho Creator.",
      },
      { status: 500 }
    );
  }
}
