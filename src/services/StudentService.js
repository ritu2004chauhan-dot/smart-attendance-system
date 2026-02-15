import connectDB from "@/config/db";
import { Student } from "@/models/Student.model";

/**
 * Student Service - Handles all student-related business logic
 */
class StudentService {
  /**
   * Create a new student
   */
  static async createStudent(studentData) {
    await connectDB();

    const student = await Student.create(studentData);
    return student.populate("classId", "name section academicYear");
  }

  /**
   * Get all students with pagination and filtering
   */
  static async getStudents(page, limit, filters = {}) {
    await connectDB();

    const skip = (page - 1) * limit;
    const query = {};

    // Apply filters
    if (filters.classId) {
      query.classId = filters.classId;
    }
    if (filters.isActive !== undefined) {
      query.isActive = filters.isActive;
    }
    if (filters.search) {
      query.$or = [
        { name: { $regex: filters.search, $options: "i" } },
        { rollNumber: { $regex: filters.search, $options: "i" } },
        { email: { $regex: filters.search, $options: "i" } },
      ];
    }

    const [students, total] = await Promise.all([
      Student.find(query)
        .populate("classId", "name section academicYear")
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 }),
      Student.countDocuments(query),
    ]);

    return { students, total };
  }

  /**
   * Get student by ID
   */
  static async getStudentById(studentId) {
    await connectDB();

    const student = await Student.findById(studentId).populate(
      "classId",
      "name section academicYear"
    );

    if (!student) {
      throw {
        message: "Student not found",
        statusCode: 404,
      };
    }

    return student;
  }

  /**
   * Update student
   */
  static async updateStudent(studentId, updateData) {
    await connectDB();

    const student = await Student.findByIdAndUpdate(studentId, updateData, {
      new: true,
      runValidators: true,
    }).populate("classId", "name section academicYear");

    if (!student) {
      throw {
        message: "Student not found",
        statusCode: 404,
      };
    }

    return student;
  }

  /**
   * Delete student
   */
  static async deleteStudent(studentId) {
    await connectDB();

    const student = await Student.findByIdAndDelete(studentId);

    if (!student) {
      throw {
        message: "Student not found",
        statusCode: 404,
      };
    }

    return { message: "Student deleted successfully" };
  }

  /**
   * Get students by class
   */
  static async getStudentsByClass(classId) {
    await connectDB();

    const students = await Student.find({ classId, isActive: true })
      .populate("classId", "name section academicYear")
      .sort({ rollNumber: 1 });

    return students;
  }
}

export default StudentService;
