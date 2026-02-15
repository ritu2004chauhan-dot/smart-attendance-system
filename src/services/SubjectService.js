import connectDB from "@/config/db";
import { Subject } from "@/models/Subject.model";

/**
 * Subject Service - Handles all subject-related business logic
 */
class SubjectService {
  /**
   * Create a new subject
   */
  static async createSubject(subjectData) {
    await connectDB();

    const subject = await Subject.create(subjectData);
    return subject.populate("classId", "name section academicYear");
  }

  /**
   * Get all subjects with pagination and filtering
   */
  static async getSubjects(page, limit, filters = {}) {
    await connectDB();

    const skip = (page - 1) * limit;
    const query = {};

    // Apply filters
    if (filters.classId) {
      query.classId = filters.classId;
    }
    if (filters.search) {
      query.name = { $regex: filters.search, $options: "i" };
    }

    const [subjects, total] = await Promise.all([
      Subject.find(query)
        .populate("classId", "name section academicYear")
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 }),
      Subject.countDocuments(query),
    ]);

    return { subjects, total };
  }

  /**
   * Get subject by ID
   */
  static async getSubjectById(subjectId) {
    await connectDB();

    const subject = await Subject.findById(subjectId).populate(
      "classId",
      "name section academicYear"
    );

    if (!subject) {
      throw {
        message: "Subject not found",
        statusCode: 404,
      };
    }

    return subject;
  }

  /**
   * Update subject
   */
  static async updateSubject(subjectId, updateData) {
    await connectDB();

    const subject = await Subject.findByIdAndUpdate(subjectId, updateData, {
      new: true,
      runValidators: true,
    }).populate("classId", "name section academicYear");

    if (!subject) {
      throw {
        message: "Subject not found",
        statusCode: 404,
      };
    }

    return subject;
  }

  /**
   * Delete subject
   */
  static async deleteSubject(subjectId) {
    await connectDB();

    const subject = await Subject.findByIdAndDelete(subjectId);

    if (!subject) {
      throw {
        message: "Subject not found",
        statusCode: 404,
      };
    }

    return { message: "Subject deleted successfully" };
  }

  /**
   * Get subjects by class
   */
  static async getSubjectsByClass(classId) {
    await connectDB();

    const subjects = await Subject.find({ classId })
      .populate("classId", "name section academicYear")
      .sort({ name: 1 });

    return subjects;
  }
}

export default SubjectService;
