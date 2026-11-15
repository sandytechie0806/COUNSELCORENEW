import { NextResponse } from "next/server";
import { getTermsStatusFromDb, CURRENT_TERMS_VERSION } from "@/lib/db";

export async function GET() {
  try {
    const status = await getTermsStatusFromDb("current_user", CURRENT_TERMS_VERSION);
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
