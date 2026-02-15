import { NextResponse } from "next/server";
import AdminService from "@/services/AdminService";
import ApiResponse from "@/lib/apiResponse";
import { validateAdminCredentials } from "@/validators";

/**
 * POST /api/auth/login
 * Login admin
 */
export async function POST(req) {
  try {
    const body = await req.json();

    // Validate input
    const validation = validateAdminCredentials(body);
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

    // Login admin
    const result = await AdminService.login(body.email, body.password);

    return NextResponse.json(
      ApiResponse.success(result, "Login successful", 200),
      { status: 200 }
    );
  } catch (error) {
    console.error("Login error:", error);

    if (error.statusCode === 401 || error.statusCode === 404) {
      return NextResponse.json(
        ApiResponse.error(error.message, error.statusCode || 401),
        { status: error.statusCode || 401 }
      );
    }

    return NextResponse.json(
      ApiResponse.error("Internal server error", 500),
      { status: 500 }
    );
  }
}
