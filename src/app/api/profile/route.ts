import { NextResponse } from "next/server";
import {
  validateDynamicProfile,
  cleanRoleSpecificData,
  DynamicProfileFormData,
  ProfessionalRole,
} from "@/lib/validation";
import { saveProfileToDb, getLatestProfile } from "@/lib/db";

export async function GET() {
  try {
    const profile = await getLatestProfile();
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

    if (!result.isValid) {
      return NextResponse.json(
        {
          success: false,
          isValid: false,
          errors: result.errors,
          message: "Profile validation failed. Please fix marked errors before saving.",
        },
        { status: 422 }
      );
    }

    // Persist to actual database
    const saved = await saveProfileToDb(cleaned);

    return NextResponse.json({
      success: true,
      message: "Professional Profile successfully saved to database.",
      profile: saved,
      percentage: result.percentage,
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
