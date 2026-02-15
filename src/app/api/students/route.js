import { NextResponse } from "next/server";
import { withAuth } from "@/middleware/auth";
import { withErrorHandler } from "@/middleware/errorHandler";
import StudentService from "@/services/StudentService";
import ApiResponse from "@/lib/apiResponse";
import { validateStudent, validatePagination } from "@/validators";

/**
 * GET /api/students
 * Get all students with pagination
 * Query params: page, limit, classId, search, isActive
 */
const getHandler = async (req) => {
  try {
    const { searchParams } = new URL(req.url);
    const { page, limit } = validatePagination(searchParams);

    const filters = {
      classId: searchParams.get("classId"),
      isActive:
        searchParams.get("isActive") === "false"
          ? false
          : searchParams.get("isActive") === "true"
            ? true
            : undefined,
      search: searchParams.get("search"),
    };

    const { students, total } = await StudentService.getStudents(
      page,
      limit,
      filters
    );

    return NextResponse.json(
      ApiResponse.paginated(students, total, page, limit),
      { status: 200 }
    );
  } catch (error) {
    console.error("Get students error:", error);
    return NextResponse.json(
      ApiResponse.error("Failed to retrieve students", 500),
      { status: 500 }
    );
  }
};

/**
 * POST /api/students
 * Create a new student
 */
const postHandler = async (req) => {
  try {
    const body = await req.json();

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

    const student = await StudentService.createStudent(body);

    return NextResponse.json(
      ApiResponse.success(student, "Student created successfully", 201),
      { status: 201 }
    );
  } catch (error) {
    console.error("Create student error:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        ApiResponse.error("Student with this roll number already exists", 400),
        { status: 400 }
      );
    }

    return NextResponse.json(
      ApiResponse.error("Failed to create student", 500),
      { status: 500 }
    );
  }
};

export const GET = withErrorHandler(withAuth(getHandler));
export const POST = withErrorHandler(withAuth(postHandler));
