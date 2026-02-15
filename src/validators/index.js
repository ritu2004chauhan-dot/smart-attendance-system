import {
  isValidEmail,
  isValidPassword,
  isValidName,
  isValidPhone,
  isValidRollNumber,
  isValidObjectId,
  isValidDate,
} from "@/lib/validation";

/**
 * Admin Registration/Login Validation
 */
export const validateAdminCredentials = (data) => {
  const errors = {};

  if (!data.email || !isValidEmail(data.email)) {
    errors.email = "Valid email is required";
  }

  if (!data.password || !isValidPassword(data.password)) {
    errors.password = "Password must be at least 6 characters";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Admin Registration Validation
 */
export const validateAdminRegistration = (data) => {
  const errors = {};

  if (!data.name || !isValidName(data.name)) {
    errors.name = "Valid name is required (2-100 characters)";
  }

  if (!data.email || !isValidEmail(data.email)) {
    errors.email = "Valid email is required";
  }

  if (!data.password || !isValidPassword(data.password)) {
    errors.password = "Password must be at least 6 characters";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Student Validation
 */
export const validateStudent = (data) => {
  const errors = {};

  if (!data.name || !isValidName(data.name)) {
    errors.name = "Valid name is required (2-100 characters)";
  }

  if (!data.rollNumber || !isValidRollNumber(data.rollNumber)) {
    errors.rollNumber = "Valid roll number is required (alphanumeric)";
  }

  if (!data.classId || !isValidObjectId(data.classId)) {
    errors.classId = "Valid class ID is required";
  }

  if (data.email && !isValidEmail(data.email)) {
    errors.email = "Valid email format is required";
  }

  if (data.phone && !isValidPhone(data.phone)) {
    errors.phone = "Valid phone number is required (10 digits)";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Class Validation
 */
export const validateClass = (data) => {
  const errors = {};

  if (!data.name || !isValidName(data.name)) {
    errors.name = "Valid class name is required";
  }

  if (!data.academicYear || typeof data.academicYear !== "string") {
    errors.academicYear = "Academic year is required";
  }

  if (data.section && typeof data.section !== "string") {
    errors.section = "Section must be a string";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Subject Validation
 */
export const validateSubject = (data) => {
  const errors = {};

  if (!data.name || !isValidName(data.name)) {
    errors.name = "Valid subject name is required";
  }

  if (!data.classId || !isValidObjectId(data.classId)) {
    errors.classId = "Valid class ID is required";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Attendance Validation
 */
export const validateAttendance = (data) => {
  const errors = {};

  if (!data.classId || !isValidObjectId(data.classId)) {
    errors.classId = "Valid class ID is required";
  }

  if (!data.date || !isValidDate(data.date)) {
    errors.date = "Valid date is required";
  }

  if (!Array.isArray(data.records) || data.records.length === 0) {
    errors.records = "At least one attendance record is required";
  } else {
    const recordErrors = [];
    data.records.forEach((record, index) => {
      if (!record.studentId || !isValidObjectId(record.studentId)) {
        recordErrors.push(`Record ${index + 1}: Invalid student ID`);
      }
      if (!record.status || !["PRESENT", "ABSENT", "LATE", "LEAVE"].includes(record.status)) {
        recordErrors.push(
          `Record ${index + 1}: Invalid attendance status`
        );
      }
    });
    if (recordErrors.length > 0) {
      errors.records = recordErrors;
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Pagination Validation
 */
export const validatePagination = (query) => {
  let page = parseInt(query.page) || 1;
  let limit = parseInt(query.limit) || 10;

  page = Math.max(1, page);
  limit = Math.min(Math.max(1, limit), 100);

  return { page, limit };
};
