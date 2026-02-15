/**
 * Standardized API Response Utility
 * Ensures consistent response format across all API endpoints
 */

class ApiResponse {
  /**
   * Success response
   * @param {*} data - Response data
   * @param {String} message - Success message
   * @param {Number} statusCode - HTTP status code
   * @returns {Object} Formatted success response
   */
  static success(data, message = "Success", statusCode = 200) {
    return {
      success: true,
      statusCode,
      message,
      data,
    };
  }

  /**
   * Error response
   * @param {String} message - Error message
   * @param {Number} statusCode - HTTP status code
   * @param {*} errors - Detailed errors
   * @returns {Object} Formatted error response
   */
  static error(message = "Error", statusCode = 500, errors = null) {
    return {
      success: false,
      statusCode,
      message,
      errors,
    };
  }

  /**
   * Paginated response
   * @param {Array} data - Array of data
   * @param {Number} total - Total count
   * @param {Number} page - Current page
   * @param {Number} limit - Items per page
   * @param {String} message - Message
   * @returns {Object} Formatted paginated response
   */
  static paginated(data, total, page, limit, message = "Success") {
    const totalPages = Math.ceil(total / limit);
    return {
      success: true,
      statusCode: 200,
      message,
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
    };
  }
}

export default ApiResponse;
