import connectDB from "@/config/db";
import { Class } from "@/models/Class.model";

/**
 * Class Service - Handles all class-related business logic
 */
class ClassService {
  /**
   * Create a new class
   */
  static async createClass(classData) {
    await connectDB();

    const classRecord = await Class.create(classData);
    return classRecord;
  }

  /**
   * Get all classes with pagination and filtering
   */
  static async getClasses(page, limit, filters = {}) {
    await connectDB();

    const skip = (page - 1) * limit;
    const query = {};

    // Apply filters
    if (filters.academicYear) {
      query.academicYear = filters.academicYear;
    }
    if (filters.search) {
      query.$or = [
        { name: { $regex: filters.search, $options: "i" } },
        { section: { $regex: filters.search, $options: "i" } },
      ];
    }

    const [classes, total] = await Promise.all([
      Class.find(query)
        .skip(skip)
        .limit(limit)
        .sort({ academicYear: -1, name: 1 }),
      Class.countDocuments(query),
    ]);

    return { classes, total };
  }

  /**
   * Get class by ID
   */
  static async getClassById(classId) {
    await connectDB();

    const classRecord = await Class.findById(classId);

    if (!classRecord) {
      throw {
        message: "Class not found",
        statusCode: 404,
      };
    }

    return classRecord;
  }

  /**
   * Update class
   */
  static async updateClass(classId, updateData) {
    await connectDB();

    const classRecord = await Class.findByIdAndUpdate(classId, updateData, {
      new: true,
      runValidators: true,
    });

    if (!classRecord) {
      throw {
        message: "Class not found",
        statusCode: 404,
      };
    }

    return classRecord;
  }

  /**
   * Delete class
   */
  static async deleteClass(classId) {
    await connectDB();

    const classRecord = await Class.findByIdAndDelete(classId);

    if (!classRecord) {
      throw {
        message: "Class not found",
        statusCode: 404,
      };
    }

    return { message: "Class deleted successfully" };
  }

  /**
   * Get all academic years
   */
  static async getAcademicYears() {
    await connectDB();

    const years = await Class.distinct("academicYear");
    return years.sort().reverse();
  }
}

export default ClassService;
