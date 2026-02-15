import { NextResponse } from "next/server";
import { withAuth } from "@/middleware/auth";
import { withErrorHandler } from "@/middleware/errorHandler";
import StudentService from "@/services/StudentService";
import ApiResponse from "@/lib/apiResponse";
import { validateStudent, validateObjectId } from "@/validators";
import { isValidObjectId } from "@/lib/validation";

/**
 * GET /api/students/[id]
 * Get student by ID
 */
const getHandler = async (req, { params }) => {
  try {
    const { id } = await params;

    if (!isValidObjectId(id)) {
      return NextResponse.json(
        ApiResponse.error("Invalid student ID", 400),
        { status: 400 }
      );
    }

    const student = await StudentService.getStudentById(id);

    return NextResponse.json(
      ApiResponse.success(student, "Student retrieved successfully"),
      { status: 200 }
    );
  } catch (error) {
    console.error("Get student error:", error);

    if (error.statusCode === 404) {
      return NextResponse.json(
        ApiResponse.error(error.message, 404),
        { status: 404 }
      );
    }

    return NextResponse.json(
      ApiResponse.error("Failed to retrieve student", 500),
      { status: 500 }
    );
  }
};

/**
 * PATCH /api/students/[id]
 * Update student
 */
const patchHandler = async (req, { params }) => {
  try {
    const { id } = await params;
    const body = await req.json();

    if (!isValidObjectId(id)) {
      return NextResponse.json(
        ApiResponse.error("Invalid student ID", 400),
        { status: 400 }
      );
    }

    // Validate input
    const validation = validateStudent(body);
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

    const student = await StudentService.updateStudent(id, body);

    return NextResponse.json(
      ApiResponse.success(student, "Student updated successfully"),
      { status: 200 }
    );
  } catch (error) {
    console.error("Update student error:", error);

    if (error.statusCode === 404) {
      return NextResponse.json(
        ApiResponse.error(error.message, 404),
        { status: 404 }
      );
    }

    return NextResponse.json(
      ApiResponse.error("Failed to update student", 500),
      { status: 500 }
    );
  }
};

/**
 * DELETE /api/students/[id]
 * Delete student
 */
const deleteHandler = async (req, { params }) => {
  try {
    const { id } = await params;

    if (!isValidObjectId(id)) {
      return NextResponse.json(
        ApiResponse.error("Invalid student ID", 400),
        { status: 400 }
      );
    }

    const result = await StudentService.deleteStudent(id);

    return NextResponse.json(
      ApiResponse.success(result, "Student deleted successfully"),
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete student error:", error);

    if (error.statusCode === 404) {
      return NextResponse.json(
        ApiResponse.error(error.message, 404),
        { status: 404 }
      );
    }

    return NextResponse.json(
      ApiResponse.error("Failed to delete student", 500),
      { status: 500 }
    );
  }
};

export const GET = withErrorHandler(withAuth(getHandler));
export const PATCH = withErrorHandler(withAuth(patchHandler));
export const DELETE = withErrorHandler(withAuth(deleteHandler));
