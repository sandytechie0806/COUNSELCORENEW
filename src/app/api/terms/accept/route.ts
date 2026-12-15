import { NextResponse } from "next/server";
import { saveTermsAcceptanceToDb, CURRENT_TERMS_VERSION } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { termsAccepted, privacyAccepted, version, email } = body;

    // Strict backend verification - both must be explicitly true
    if (!termsAccepted || !privacyAccepted) {
      return NextResponse.json(
        {
          success: false,
          message: "You must agree to both the Terms & Conditions and Privacy Policy to proceed.",
        },
        { status: 422 }
      );
    }

    const targetVersion = version || CURRENT_TERMS_VERSION;
    const userId =
      typeof email === "string" && email.trim()
        ? email.trim().toLowerCase()
        : "current_user";
    const record = await saveTermsAcceptanceToDb(userId, targetVersion);

    return NextResponse.json({
      success: true,
      message: "Terms & Conditions accepted successfully.",
      ...record,
    });
  } catch (error: any) {
    console.error("Terms accept error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to record terms acceptance", error: error?.message, stack: error?.stack },
      { status: 500 }
    );
  }
}
