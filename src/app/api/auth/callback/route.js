import { NextResponse } from "next/server";
import { getZohoAccessToken } from "@/lib/zoho";

export async function GET(request) {
  const code = request.nextUrl.searchParams.get("code");

  try {
    if (code) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Zoho authorization code exchange is no longer supported. Set ZOHO_ACCESS_TOKEN or ZOHO_REFRESH_TOKEN with ZOHO_CLIENT_ID and ZOHO_CLIENT_SECRET.",
        },
        { status: 400 }
      );
    }

    const accessToken = await getZohoAccessToken();

    return NextResponse.json({
      ok: true,
      message: "Zoho token validation succeeded using environment configuration.",
      hasAccessToken: Boolean(accessToken),
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}
