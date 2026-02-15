import connectDB from "@/config/db";
import { Attendance } from "@/models/Attendance.model";

/**
 * Attendance Service - Handles all attendance-related business logic
 */
class AttendanceService {
  /**
   * Mark attendance for a class
   */
  static async markAttendance(attendanceData) {
    await connectDB();

    // Check if attendance already exists for this date and class
    const existingAttendance = await Attendance.findOne({
      classId: attendanceData.classId,
      date: {
        $gte: new Date(attendanceData.date).setHours(0, 0, 0, 0),
        $lt: new Date(attendanceData.date).setHours(23, 59, 59, 999),
      },
    });

    if (existingAttendance && !attendanceData._id) {
      throw {
        message: "Attendance already marked for this date",
        statusCode: 409,
      };
    }

    const attendance = await Attendance.create(attendanceData);
    return attendance
      .populate("classId", "name section academicYear")
      .populate("subjectId", "name")
      .populate("takenBy", "name email")
      .populate("records.studentId", "name rollNumber email");
  }

  /**
   * Get all attendance records with pagination and filtering
   */
  static async getAttendanceRecords(page, limit, filters = {}) {
    await connectDB();

    const skip = (page - 1) * limit;
    const query = {};

    // Apply filters
    if (filters.classId) {
      query.classId = filters.classId;
    }
    if (filters.startDate || filters.endDate) {
      query.date = {};
      if (filters.startDate) {
        query.date.$gte = new Date(filters.startDate);
      }
      if (filters.endDate) {
        query.date.$lte = new Date(filters.endDate);
      }
    }

    const [records, total] = await Promise.all([
      Attendance.find(query)
        .populate("classId", "name section academicYear")
        .populate("subjectId", "name")
        .populate("takenBy", "name email")
        .populate("records.studentId", "name rollNumber email")
        .skip(skip)
        .limit(limit)
        .sort({ date: -1 }),
      Attendance.countDocuments(query),
    ]);

    return { records, total };
  }

  /**
   * Get attendance record by ID
   */
  static async getAttendanceById(attendanceId) {
    await connectDB();

    const attendance = await Attendance.findById(attendanceId)
      .populate("classId", "name section academicYear")
      .populate("subjectId", "name")
      .populate("takenBy", "name email")
      .populate("records.studentId", "name rollNumber email");

    if (!attendance) {
      throw {
        message: "Attendance record not found",
        statusCode: 404,
      };
    }

    return attendance;
  }

  /**
   * Update attendance record
   */
  static async updateAttendance(attendanceId, updateData) {
    await connectDB();

    const attendance = await Attendance.findByIdAndUpdate(
      attendanceId,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    )
      .populate("classId", "name section academicYear")
      .populate("subjectId", "name")
      .populate("takenBy", "name email")
      .populate("records.studentId", "name rollNumber email");

    if (!attendance) {
      throw {
        message: "Attendance record not found",
        statusCode: 404,
      };
    }

    return attendance;
  }

  /**
   * Delete attendance record
   */
  static async deleteAttendance(attendanceId) {
    await connectDB();

    const attendance = await Attendance.findByIdAndDelete(attendanceId);

    if (!attendance) {
      throw {
        message: "Attendance record not found",
        statusCode: 404,
      };
    }

    return { message: "Attendance record deleted successfully" };
  }

  /**
   * Get attendance report for a student
   */
  static async getStudentAttendanceReport(studentId, startDate, endDate) {
    await connectDB();

    const query = {
      "records.studentId": studentId,
    };

    if (startDate || endDate) {
      query.date = {};
      if (startDate) {
        query.date.$gte = new Date(startDate);
      }
      if (endDate) {
        query.date.$lte = new Date(endDate);
      }
    }

    const records = await Attendance.find(query)
      .populate("classId", "name section academicYear")
      .populate("subjectId", "name")
      .sort({ date: -1 });

    // Calculate statistics
    let present = 0,
      absent = 0,
      late = 0,
      leave = 0;

    records.forEach((record) => {
      record.records.forEach((r) => {
        if (r.studentId.toString() === studentId) {
          if (r.status === "PRESENT") present++;
          else if (r.status === "ABSENT") absent++;
          else if (r.status === "LATE") late++;
          else if (r.status === "LEAVE") leave++;
        }
      });
    });

    return {
      records,
      statistics: {
        present,
        absent,
        late,
        leave,
        total: present + absent + late + leave,
      },
    };
  }

  /**
   * Get attendance report for a class
   */
  static async getClassAttendanceReport(classId, startDate, endDate) {
    await connectDB();

    const query = { classId };

    if (startDate || endDate) {
      query.date = {};
      if (startDate) {
        query.date.$gte = new Date(startDate);
      }
      if (endDate) {
        query.date.$lte = new Date(endDate);
      }
    }

    const records = await Attendance.find(query)
      .populate("classId", "name section academicYear")
      .populate("subjectId", "name")
      .populate("records.studentId", "name rollNumber email")
      .sort({ date: -1 });

    return records;
  }
}

export default AttendanceService;
