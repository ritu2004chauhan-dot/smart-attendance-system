import { NextResponse } from "next/server";
import { withAuth } from "@/middleware/auth";
import { withErrorHandler } from "@/middleware/errorHandler";
import AttendanceService from "@/services/AttendanceService";
import ApiResponse from "@/lib/apiResponse";
import { isValidObjectId } from "@/lib/validation";

/**
 * GET /api/attendance/report/student/[studentId]
 * Get attendance report for a student
 * Query params: startDate, endDate
 */
const studentReportHandler = async (req, { params }) => {
  try {
    const { studentId } = await params;
    const { searchParams } = new URL(req.url);

    if (!isValidObjectId(studentId)) {
      return NextResponse.json(
        ApiResponse.error("Invalid student ID", 400),
        { status: 400 }
      );
    }

    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");

    const report = await AttendanceService.getStudentAttendanceReport(
      studentId,
      startDate,
      endDate
    );

    return NextResponse.json(
      ApiResponse.success(
        report,
        "Student attendance report retrieved successfully"
      ),
      { status: 200 }
    );
  } catch (error) {
    console.error("Get student attendance report error:", error);
    return NextResponse.json(
      ApiResponse.error("Failed to retrieve student attendance report", 500),
      { status: 500 }
    );
  }
};

/**
 * GET /api/attendance/report/class/[classId]
 * Get attendance report for a class
 * Query params: startDate, endDate
 */
const classReportHandler = async (req, { params }) => {
  try {
    const { classId } = await params;
    const { searchParams } = new URL(req.url);

    if (!isValidObjectId(classId)) {
      return NextResponse.json(
        ApiResponse.error("Invalid class ID", 400),
        { status: 400 }
      );
    }

    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");

    const report = await AttendanceService.getClassAttendanceReport(
      classId,
      startDate,
      endDate
    );

    return NextResponse.json(
      ApiResponse.success(
        report,
        "Class attendance report retrieved successfully"
      ),
      { status: 200 }
    );
  } catch (error) {
    console.error("Get class attendance report error:", error);
    return NextResponse.json(
      ApiResponse.error("Failed to retrieve class attendance report", 500),
      { status: 500 }
    );
  }
};

export const GET_STUDENT_REPORT = withErrorHandler(
  withAuth(studentReportHandler)
);
export const GET_CLASS_REPORT = withErrorHandler(
  withAuth(classReportHandler)
);
