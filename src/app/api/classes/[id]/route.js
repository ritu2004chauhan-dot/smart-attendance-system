import { NextResponse } from "next/server";
import { withAuth } from "@/middleware/auth";
import { withErrorHandler } from "@/middleware/errorHandler";
import ClassService from "@/services/ClassService";
import ApiResponse from "@/lib/apiResponse";
import { validateClass } from "@/validators";
import { isValidObjectId } from "@/lib/validation";

/**
 * GET /api/classes/[id]
 * Get class by ID
 */
const getHandler = async (req, { params }) => {
  try {
    const { id } = await params;

    if (!isValidObjectId(id)) {
      return NextResponse.json(
        ApiResponse.error("Invalid class ID", 400),
        { status: 400 }
      );
    }

    const classRecord = await ClassService.getClassById(id);

    return NextResponse.json(
      ApiResponse.success(classRecord, "Class retrieved successfully"),
      { status: 200 }
    );
  } catch (error) {
    console.error("Get class error:", error);

    if (error.statusCode === 404) {
      return NextResponse.json(
        ApiResponse.error(error.message, 404),
        { status: 404 }
      );
    }

    return NextResponse.json(
      ApiResponse.error("Failed to retrieve class", 500),
      { status: 500 }
    );
  }
};

/**
 * PATCH /api/classes/[id]
 * Update class
 */
const patchHandler = async (req, { params }) => {
  try {
    const { id } = await params;
    const body = await req.json();

    if (!isValidObjectId(id)) {
      return NextResponse.json(
        ApiResponse.error("Invalid class ID", 400),
        { status: 400 }
      );
    }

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

    const classRecord = await ClassService.updateClass(id, body);

    return NextResponse.json(
      ApiResponse.success(classRecord, "Class updated successfully"),
      { status: 200 }
    );
  } catch (error) {
    console.error("Update class error:", error);

    if (error.statusCode === 404) {
      return NextResponse.json(
        ApiResponse.error(error.message, 404),
        { status: 404 }
      );
    }

    return NextResponse.json(
      ApiResponse.error("Failed to update class", 500),
      { status: 500 }
    );
  }
};

/**
 * DELETE /api/classes/[id]
 * Delete class
 */
const deleteHandler = async (req, { params }) => {
  try {
    const { id } = await params;

    if (!isValidObjectId(id)) {
      return NextResponse.json(
        ApiResponse.error("Invalid class ID", 400),
        { status: 400 }
      );
    }

    const result = await ClassService.deleteClass(id);

    return NextResponse.json(
      ApiResponse.success(result, "Class deleted successfully"),
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete class error:", error);

    if (error.statusCode === 404) {
      return NextResponse.json(
        ApiResponse.error(error.message, 404),
        { status: 404 }
      );
    }

    return NextResponse.json(
      ApiResponse.error("Failed to delete class", 500),
      { status: 500 }
    );
  }
};

export const GET = withErrorHandler(withAuth(getHandler));
export const PATCH = withErrorHandler(withAuth(patchHandler));
export const DELETE = withErrorHandler(withAuth(deleteHandler));
