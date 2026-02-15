import { NextResponse } from "next/server";
import { withAuth } from "@/middleware/auth";
import { withErrorHandler } from "@/middleware/errorHandler";
import SubjectService from "@/services/SubjectService";
import ApiResponse from "@/lib/apiResponse";
import { validateSubject, validatePagination } from "@/validators";

/**
 * GET /api/subjects
 * Get all subjects with pagination
 * Query params: page, limit, classId, search
 */
const getHandler = async (req) => {
  try {
    const { searchParams } = new URL(req.url);
    const { page, limit } = validatePagination(searchParams);

    const filters = {
      classId: searchParams.get("classId"),
      search: searchParams.get("search"),
    };

    const { subjects, total } = await SubjectService.getSubjects(
      page,
      limit,
      filters
    );

    return NextResponse.json(
      ApiResponse.paginated(subjects, total, page, limit),
      { status: 200 }
    );
  } catch (error) {
    console.error("Get subjects error:", error);
    return NextResponse.json(
      ApiResponse.error("Failed to retrieve subjects", 500),
      { status: 500 }
    );
  }
};

/**
 * POST /api/subjects
 * Create a new subject
 */
const postHandler = async (req) => {
  try {
    const body = await req.json();

    // Validate input
    const validation = validateSubject(body);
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

    const subject = await SubjectService.createSubject(body);

    return NextResponse.json(
      ApiResponse.success(subject, "Subject created successfully", 201),
      { status: 201 }
    );
  } catch (error) {
    console.error("Create subject error:", error);
    return NextResponse.json(
      ApiResponse.error("Failed to create subject", 500),
      { status: 500 }
    );
  }
};

export const GET = withErrorHandler(withAuth(getHandler));
export const POST = withErrorHandler(withAuth(postHandler));
