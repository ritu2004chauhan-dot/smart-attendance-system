import jwt from "jsonwebtoken";

const SECRET_KEY = process.env.JWT_SECRET_KEY || "your-secret-key-change-in-production";

/**
 * Generate JWT token for admin
 * @param {String} adminId
 * @returns {String} JWT token
 */
export const generateToken = (adminId) => {
  try {
    const token = jwt.sign(
      { adminId, iat: Date.now() },
      SECRET_KEY,
      { expiresIn: "7d" }
    );
    return token;
  } catch (error) {
    console.error("Error generating token:", error);
    throw new Error("Failed to generate token");
  }
};

/**
 * Verify JWT token
 * @param {String} token
 * @returns {Object} Decoded token data
 */
export const verifyToken = (token) => {
  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    return decoded;
  } catch (error) {
    console.error("Token verification failed:", error);
    throw new Error("Invalid or expired token");
  }
};

/**
 * Extract token from request headers
 * @param {Object} req - Next.js request object
 * @returns {String} Token or null
 */
export const getTokenFromHeaders = (req) => {
  const authHeader = req.headers.get("authorization");
  if (!authHeader) return null;

  const tokenParts = authHeader.split(" ");
  if (tokenParts.length !== 2 || tokenParts[0] !== "Bearer") {
    return null;
  }

  return tokenParts[1];
};
