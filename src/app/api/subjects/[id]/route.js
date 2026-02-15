import { NextResponse } from "next/server";
import { withAuth } from "@/middleware/auth";
import { withErrorHandler } from "@/middleware/errorHandler";
import SubjectService from "@/services/SubjectService";
import ApiResponse from "@/lib/apiResponse";
import { validateSubject } from "@/validators";
import { isValidObjectId } from "@/lib/validation";

/**
 * GET /api/subjects/[id]
 * Get subject by ID
 */
const getHandler = async (req, { params }) => {
  try {
    const { id } = await params;

    if (!isValidObjectId(id)) {
      return NextResponse.json(
        ApiResponse.error("Invalid subject ID", 400),
        { status: 400 }
      );
    }

    const subject = await SubjectService.getSubjectById(id);

    return NextResponse.json(
      ApiResponse.success(subject, "Subject retrieved successfully"),
      { status: 200 }
    );
  } catch (error) {
    console.error("Get subject error:", error);

    if (error.statusCode === 404) {
      return NextResponse.json(
        ApiResponse.error(error.message, 404),
        { status: 404 }
      );
    }

    return NextResponse.json(
      ApiResponse.error("Failed to retrieve subject", 500),
      { status: 500 }
    );
  }
};

/**
 * PATCH /api/subjects/[id]
 * Update subject
 */
const patchHandler = async (req, { params }) => {
  try {
    const { id } = await params;
    const body = await req.json();

    if (!isValidObjectId(id)) {
      return NextResponse.json(
        ApiResponse.error("Invalid subject ID", 400),
        { status: 400 }
      );
    }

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

    const subject = await SubjectService.updateSubject(id, body);

    return NextResponse.json(
      ApiResponse.success(subject, "Subject updated successfully"),
      { status: 200 }
    );
  } catch (error) {
    console.error("Update subject error:", error);

    if (error.statusCode === 404) {
      return NextResponse.json(
        ApiResponse.error(error.message, 404),
        { status: 404 }
      );
    }

    return NextResponse.json(
      ApiResponse.error("Failed to update subject", 500),
      { status: 500 }
    );
  }
};

/**
 * DELETE /api/subjects/[id]
 * Delete subject
 */
const deleteHandler = async (req, { params }) => {
  try {
    const { id } = await params;

    if (!isValidObjectId(id)) {
      return NextResponse.json(
        ApiResponse.error("Invalid subject ID", 400),
        { status: 400 }
      );
    }

    const result = await SubjectService.deleteSubject(id);

    return NextResponse.json(
      ApiResponse.success(result, "Subject deleted successfully"),
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete subject error:", error);

    if (error.statusCode === 404) {
      return NextResponse.json(
        ApiResponse.error(error.message, 404),
        { status: 404 }
      );
    }

    return NextResponse.json(
      ApiResponse.error("Failed to delete subject", 500),
      { status: 500 }
    );
  }
};

export const GET = withErrorHandler(withAuth(getHandler));
export const PATCH = withErrorHandler(withAuth(patchHandler));
export const DELETE = withErrorHandler(withAuth(deleteHandler));
