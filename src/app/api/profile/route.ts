import { NextResponse } from "next/server";
import {
  validateDynamicProfile,
  cleanRoleSpecificData,
  DynamicProfileFormData,
  ProfessionalRole,
} from "@/lib/validation";
import { saveProfileToDb, getProfileFromDb, getLatestProfile } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get("email")?.trim().toLowerCase();
    const profile = email ? await getProfileFromDb(email) : await getLatestProfile();
    if (!profile) {
      return NextResponse.json({ success: true, profile: null });
    }
    return NextResponse.json({ success: true, profile });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: "Failed to load profile", error: error?.message },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const rawData = (await request.json()) as DynamicProfileFormData;
    const role = (rawData.role || "") as ProfessionalRole;

    if (!role) {
      return NextResponse.json(
        { success: false, message: "Professional Role is required." },
        { status: 400 }
      );
    }

    // Clean and validate role-specific data
    const cleaned = cleanRoleSpecificData(rawData, role);
    const result = validateDynamicProfile(cleaned);

    // Persist to actual database keyed by normalized email when available
    const userId = cleaned.email?.trim().toLowerCase() || "current_user";
    const saved = await saveProfileToDb(cleaned, userId);

    return NextResponse.json({
      success: true,
      message: result.isValid
        ? "Professional Profile successfully verified and saved."
        : "Professional profile progress successfully saved.",
      profile: saved,
      percentage: result.percentage,
      completedCount: result.completedCount,
      totalFieldCount: result.totalFieldCount,
      isValid: result.isValid,
      errors: result.errors,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to save profile",
        error: error?.message || "Server Error",
      },
      { status: 500 }
    );
  }
}
