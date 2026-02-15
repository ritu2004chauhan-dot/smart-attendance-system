import { NextResponse } from "next/server";
import { withAuth } from "@/middleware/auth";
import { withErrorHandler } from "@/middleware/errorHandler";
import AttendanceService from "@/services/AttendanceService";
import ApiResponse from "@/lib/apiResponse";
import { validateAttendance, validatePagination } from "@/validators";

/**
 * GET /api/attendance
 * Get all attendance records with pagination
 * Query params: page, limit, classId, startDate, endDate
 */
const getHandler = async (req) => {
  try {
    const { searchParams } = new URL(req.url);
    const { page, limit } = validatePagination(searchParams);

    const filters = {
      classId: searchParams.get("classId"),
      startDate: searchParams.get("startDate"),
      endDate: searchParams.get("endDate"),
    };

    const { records, total } = await AttendanceService.getAttendanceRecords(
      page,
      limit,
      filters
    );

    return NextResponse.json(
      ApiResponse.paginated(records, total, page, limit),
      { status: 200 }
    );
  } catch (error) {
    console.error("Get attendance records error:", error);
    return NextResponse.json(
      ApiResponse.error("Failed to retrieve attendance records", 500),
      { status: 500 }
    );
  }
};

/**
 * POST /api/attendance
 * Mark attendance for a class
 */
const postHandler = async (req) => {
  try {
    const body = await req.json();

    // Validate input
    const validation = validateAttendance(body);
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

    // Add admin who marked attendance
    body.takenBy = req.admin.id;

    const attendance = await AttendanceService.markAttendance(body);

    return NextResponse.json(
      ApiResponse.success(attendance, "Attendance marked successfully", 201),
      { status: 201 }
    );
  } catch (error) {
    console.error("Mark attendance error:", error);

    if (error.statusCode === 409) {
      return NextResponse.json(
        ApiResponse.error(error.message, 409),
        { status: 409 }
      );
    }

    return NextResponse.json(
      ApiResponse.error("Failed to mark attendance", 500),
      { status: 500 }
    );
  }
};

export const GET = withErrorHandler(withAuth(getHandler));
export const POST = withErrorHandler(withAuth(postHandler));
