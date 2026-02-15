/**
 * Application Constants
 */

// Attendance Status
export const ATTENDANCE_STATUS = {
  PRESENT: "PRESENT",
  ABSENT: "ABSENT",
  LATE: "LATE",
  LEAVE: "LEAVE",
};

// Attendance Status Values
export const ATTENDANCE_STATUS_VALUES = Object.values(ATTENDANCE_STATUS);

// Attendance Method
export const ATTENDANCE_METHOD = {
  MANUAL: "MANUAL",
  QR: "QR",
  FACE: "FACE",
  BIOMETRIC: "BIOMETRIC",
};

// Attendance Method Values
export const ATTENDANCE_METHOD_VALUES = Object.values(ATTENDANCE_METHOD);

// User Roles
export const ROLES = {
  ADMIN: "ADMIN",
};

// Pagination defaults
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
};

// API Messages
export const API_MESSAGES = {
  // Auth messages
  LOGIN_SUCCESS: "Login successful",
  LOGIN_FAILED: "Invalid email or password",
  LOGOUT_SUCCESS: "Logout successful",
  TOKEN_REQUIRED: "Token is required",
  UNAUTHORIZED: "Unauthorized access",

  // CRUD messages
  CREATED_SUCCESS: "Record created successfully",
  UPDATED_SUCCESS: "Record updated successfully",
  DELETED_SUCCESS: "Record deleted successfully",
  RETRIEVED_SUCCESS: "Records retrieved successfully",
  NOT_FOUND: "Record not found",

  // Student messages
  STUDENT_CREATED: "Student created successfully",
  STUDENT_UPDATED: "Student updated successfully",
  STUDENT_DELETED: "Student deleted successfully",
  STUDENT_NOT_FOUND: "Student not found",

  // Class messages
  CLASS_CREATED: "Class created successfully",
  CLASS_UPDATED: "Class updated successfully",
  CLASS_DELETED: "Class deleted successfully",
  CLASS_NOT_FOUND: "Class not found",

  // Subject messages
  SUBJECT_CREATED: "Subject created successfully",
  SUBJECT_UPDATED: "Subject updated successfully",
  SUBJECT_DELETED: "Subject deleted successfully",
  SUBJECT_NOT_FOUND: "Subject not found",

  // Attendance messages
  ATTENDANCE_MARKED: "Attendance marked successfully",
  ATTENDANCE_UPDATED: "Attendance updated successfully",
  ATTENDANCE_DELETED: "Attendance deleted successfully",

  // Validation errors
  VALIDATION_ERROR: "Validation failed",
  INVALID_EMAIL: "Invalid email format",
  INVALID_PHONE: "Invalid phone format",
  INVALID_PASSWORD: "Password must be at least 6 characters",
  REQUIRED_FIELD: "This field is required",
};

// HTTP Status Codes (for reference)
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_ERROR: 500,
};

// Date formats
export const DATE_FORMAT = {
  DISPLAY: "YYYY-MM-DD",
  ISO: "YYYY-MM-DDTHH:mm:ss.SSSZ",
};
