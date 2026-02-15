import { NextResponse } from "next/server";
import { withAuth } from "@/middleware/auth";
import { withErrorHandler } from "@/middleware/errorHandler";
import ClassService from "@/services/ClassService";
import ApiResponse from "@/lib/apiResponse";
import { validateClass, validatePagination } from "@/validators";

/**
 * GET /api/classes
 * Get all classes with pagination
 * Query params: page, limit, academicYear, search
 */
const getHandler = async (req) => {
  try {
    const { searchParams } = new URL(req.url);
    const { page, limit } = validatePagination(searchParams);

    const filters = {
      academicYear: searchParams.get("academicYear"),
      search: searchParams.get("search"),
    };

    const { classes, total } = await ClassService.getClasses(
      page,
      limit,
      filters
    );

    return NextResponse.json(
      ApiResponse.paginated(classes, total, page, limit),
      { status: 200 }
    );
  } catch (error) {
    console.error("Get classes error:", error);
    return NextResponse.json(
      ApiResponse.error("Failed to retrieve classes", 500),
      { status: 500 }
    );
  }
};

/**
 * POST /api/classes
 * Create a new class
 */
const postHandler = async (req) => {
  try {
    const body = await req.json();

    // Validate input
    const validation = validateClass(body);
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

    const classRecord = await ClassService.createClass(body);

    return NextResponse.json(
      ApiResponse.success(classRecord, "Class created successfully", 201),
      { status: 201 }
    );
  } catch (error) {
    console.error("Create class error:", error);
    return NextResponse.json(
      ApiResponse.error("Failed to create class", 500),
      { status: 500 }
    );
  }
};

export const GET = withErrorHandler(withAuth(getHandler));
export const POST = withErrorHandler(withAuth(postHandler));
