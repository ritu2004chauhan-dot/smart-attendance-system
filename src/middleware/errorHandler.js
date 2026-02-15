import ApiResponse from "@/lib/apiResponse";

/**
 * Global error handler for API routes
 * Catches and formats all errors into consistent response
 * @param {Function} handler - API route handler
 * @returns {Function} Wrapped handler with error handling
 */
export const withErrorHandler = (handler) => {
  return async (req, res) => {
    try {
      return await handler(req, res);
    } catch (error) {
      console.error("API Error:", error);

      // Mongoose validation error
      if (error.name === "ValidationError") {
        const errorMessages = Object.values(error.errors).map(
          (err) => err.message
        );
        return res.status(400).json(
          ApiResponse.error(
            "Validation error",
            400,
            errorMessages
          )
        );
      }

      // Mongoose duplicate key error
      if (error.code === 11000) {
        const field = Object.keys(error.keyPattern)[0];
        return res.status(400).json(
          ApiResponse.error(
            `${field} already exists`,
            400
          )
        );
      }

      // Mongoose cast error
      if (error.name === "CastError") {
        return res.status(400).json(
          ApiResponse.error("Invalid ID format", 400)
        );
      }

      // Default error
      return res.status(error.statusCode || 500).json(
        ApiResponse.error(
          error.message || "Internal server error",
          error.statusCode || 500
        )
      );
    }
  };
};
