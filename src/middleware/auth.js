import { getTokenFromHeaders, verifyToken } from "@/lib/jwt";
import ApiResponse from "@/lib/apiResponse";
import connectDB from "@/config/db";
import { Admin } from "@/models/Admin.model";

/**
 * Middleware to verify admin authentication
 * Extracts and verifies JWT token from request headers
 * @param {Function} handler - API route handler
 * @returns {Function} Wrapped handler with authentication
 */
export const withAuth = (handler) => {
  return async (req, res) => {
    try {
      // Get token from headers
      const token = getTokenFromHeaders(req);

      if (!token) {
        return res.status(401).json(
          ApiResponse.error("Unauthorized: No token provided", 401)
        );
      }

      // Verify token
      const decoded = verifyToken(token);

      // Connect to database
      await connectDB();

      // Fetch admin details
      const admin = await Admin.findById(decoded.adminId).select("-password");

    //   const admin = await Admin.findById(decoded.adminId).select(
    //     "id email name role -password"
    //   );

      if (!admin) {
        return res.status(401).json(
          ApiResponse.error("Unauthorized: Admin not found", 401)
        );
      }

      // Attach admin to request
      req.admin = admin;

      // Call handler
      return handler(req, res);
    } catch (error) {
      console.error("Authentication error:", error);

      if (error.message.includes("Invalid or expired token")) {
        return res.status(401).json(
          ApiResponse.error("Unauthorized: Invalid or expired token", 401)
        );
      }

      return res.status(500).json(
        ApiResponse.error("Internal server error", 500)
      );
    }
  };
};

/**
 * Middleware for handling multiple HTTP methods
 * @param {Object} handlers - Object mapping HTTP methods to handler functions
 * @returns {Function} Handler function
 */
export const handleMethods = (handlers) => {
  return (req, res) => {
    const method = req.method;

    if (!(method in handlers)) {
      return res.status(405).json(
        ApiResponse.error(`Method ${method} not allowed`, 405)
      );
    }

    return handlers[method](req, res);
  };
};
