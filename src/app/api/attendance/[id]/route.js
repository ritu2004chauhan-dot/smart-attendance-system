import { NextResponse } from "next/server";
import { withAuth } from "@/middleware/auth";
import { withErrorHandler } from "@/middleware/errorHandler";
import AttendanceService from "@/services/AttendanceService";
import ApiResponse from "@/lib/apiResponse";
import { isValidObjectId } from "@/lib/validation";

/**
 * GET /api/attendance/[id]
 * Get attendance record by ID
 */
const getHandler = async (req, { params }) => {
  try {
    const { id } = await params;

    if (!isValidObjectId(id)) {
      return NextResponse.json(
        ApiResponse.error("Invalid attendance ID", 400),
        { status: 400 }
      );
    }

    const attendance = await AttendanceService.getAttendanceById(id);

    return NextResponse.json(
      ApiResponse.success(attendance, "Attendance retrieved successfully"),
      { status: 200 }
    );
  } catch (error) {
    console.error("Get attendance error:", error);

    if (error.statusCode === 404) {
      return NextResponse.json(
        ApiResponse.error(error.message, 404),
        { status: 404 }
      );
    }

    return NextResponse.json(
      ApiResponse.error("Failed to retrieve attendance", 500),
      { status: 500 }
    );
  }
};

/**
 * PATCH /api/attendance/[id]
 * Update attendance record
 */
const patchHandler = async (req, { params }) => {
  try {
    const { id } = await params;
    const body = await req.json();

    if (!isValidObjectId(id)) {
      return NextResponse.json(
        ApiResponse.error("Invalid attendance ID", 400),
        { status: 400 }
      );
    }

    const attendance = await AttendanceService.updateAttendance(id, body);

    return NextResponse.json(
      ApiResponse.success(attendance, "Attendance updated successfully"),
      { status: 200 }
    );
  } catch (error) {
    console.error("Update attendance error:", error);

    if (error.statusCode === 404) {
      return NextResponse.json(
        ApiResponse.error(error.message, 404),
        { status: 404 }
      );
    }

    return NextResponse.json(
      ApiResponse.error("Failed to update attendance", 500),
      { status: 500 }
    );
  }
};

/**
 * DELETE /api/attendance/[id]
 * Delete attendance record
 */
const deleteHandler = async (req, { params }) => {
  try {
    const { id } = await params;

    if (!isValidObjectId(id)) {
      return NextResponse.json(
        ApiResponse.error("Invalid attendance ID", 400),
        { status: 400 }
      );
    }

    const result = await AttendanceService.deleteAttendance(id);

    return NextResponse.json(
      ApiResponse.success(result, "Attendance deleted successfully"),
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete attendance error:", error);

    if (error.statusCode === 404) {
      return NextResponse.json(
        ApiResponse.error(error.message, 404),
        { status: 404 }
      );
    }

    return NextResponse.json(
      ApiResponse.error("Failed to delete attendance", 500),
      { status: 500 }
    );
  }
};

export const GET = withErrorHandler(withAuth(getHandler));
export const PATCH = withErrorHandler(withAuth(patchHandler));
export const DELETE = withErrorHandler(withAuth(deleteHandler));
