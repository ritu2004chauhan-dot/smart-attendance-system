import { NextResponse } from "next/server";
import { withAuth } from "@/middleware/auth";
import { withErrorHandler } from "@/middleware/errorHandler";
import AdminService from "@/services/AdminService";
import ApiResponse from "@/lib/apiResponse";

/**
 * GET /api/auth/me
 * Get current admin profile
 */
const handler = async (req, res) => {
  try {
    const admin = await AdminService.getAdmin(req.admin.id.toString());

    return NextResponse.json(
      ApiResponse.success(admin, "Admin profile retrieved successfully"),
      { status: 200 }
    );
  } catch (error) {
    console.error("Profile error:", error);

    if (error.statusCode === 404) {
      return NextResponse.json(
        ApiResponse.error(error.message, 404),
        { status: 404 }
      );
    }

    return NextResponse.json(
      ApiResponse.error("Internal server error", 500),
      { status: 500 }
    );
  }
};

export const GET = withErrorHandler(withAuth(handler));
