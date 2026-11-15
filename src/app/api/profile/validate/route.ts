import { NextResponse } from "next/server";
import {
  validateDynamicProfile,
  cleanRoleSpecificData,
  DynamicProfileFormData,
  ProfessionalRole,
} from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const rawData = (await request.json()) as DynamicProfileFormData;
    const role = (rawData.role || "") as ProfessionalRole;

    // Purge hidden fields belonging to other roles
    const cleaned = cleanRoleSpecificData(rawData, role);
    const result = validateDynamicProfile(cleaned);

    if (!result.isValid) {
      return NextResponse.json(
        {
          success: false,
          isValid: false,
          role,
          errors: result.errors,
          status: result.status,
          completedCount: result.completedCount,
          totalFieldCount: result.totalFieldCount,
          percentage: result.percentage,
          requiredKeys: result.requiredKeys,
          message: `Validation failed for role "${role}". Please correct the marked fields.`,
        },
        { status: 422 }
      );
    }

    return NextResponse.json({
      success: true,
      isValid: true,
      role,
      data: cleaned,
      completedCount: result.completedCount,
      totalFieldCount: result.totalFieldCount,
      percentage: result.percentage,
      message: `Profile successfully validated for role: ${role}`,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: "Malformed request payload",
        error: error?.message || "Invalid JSON",
      },
      { status: 400 }
    );
  }
}
