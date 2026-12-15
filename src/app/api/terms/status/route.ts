import { NextResponse } from "next/server";
import { getTermsStatusFromDb, CURRENT_TERMS_VERSION } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get("email")?.trim().toLowerCase();
    const userId = email || "current_user";
    const status = await getTermsStatusFromDb(userId, CURRENT_TERMS_VERSION);
    return NextResponse.json({
      success: true,
      currentVersion: CURRENT_TERMS_VERSION,
      ...status,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: "Failed to check terms status", error: error?.message },
      { status: 500 }
    );
  }
}
