import { NextResponse } from "next/server";
import AdminService from "@/services/AdminService";
import ApiResponse from "@/lib/apiResponse";
import { validateAdminRegistration } from "@/validators";

/**
 * POST /api/auth/register
 * Register a new admin
 */
export async function POST(req) {
  try {
    const body = await req.json();

    // Validate input
    const validation = validateAdminRegistration(body);
    if (!validation.isValid) {
      return NextResponse.json(
        ApiResponse.error(
          "Validation failed",
          400,
          validation.errors
        ),
        { status: 400 }
      );
    }

    // Register admin
    const result = await AdminService.register(
      body.name,
      body.email,
      body.password
    );

    return NextResponse.json(
      ApiResponse.success(
        result,
        "Admin registered successfully",
        201
      ),
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);

    if (error.statusCode === 400) {
      return NextResponse.json(
        ApiResponse.error(error.message, 400),
        { status: 400 }
      );
    }

    return NextResponse.json(
      ApiResponse.error("Internal server error", 500),
      { status: 500 }
    );
  }
}
