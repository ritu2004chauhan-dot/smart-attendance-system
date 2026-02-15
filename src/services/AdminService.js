import connectDB from "@/config/db";
import { Admin } from "@/models/Admin.model";
import { hashPassword, comparePassword } from "@/lib/password";
import { generateToken } from "@/lib/jwt";

/**
 * Admin Service - Handles all admin-related business logic
 */
class AdminService {
  /**
   * Register a new admin
   */
  static async register(name, email, password) {
    await connectDB();

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      throw {
        message: "Admin with this email already exists",
        statusCode: 400,
      };
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create admin
    const admin = await Admin.create({
      name,
      email,
      password: hashedPassword,
    });

    // Generate token
    const token = generateToken(admin._id.toString());

    return {
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
      token,
    };
  }

  /**
   * Login admin
   */
  static async login(email, password) {
    await connectDB();

    // Find admin by email
    const admin = await Admin.findOne({ email });
    if (!admin) {
      throw {
        message: "Invalid email or password",
        statusCode: 401,
      };
    }

    // Compare password
    const isPasswordValid = await comparePassword(password, admin.password);
    if (!isPasswordValid) {
      throw {
        message: "Invalid email or password",
        statusCode: 401,
      };
    }

    // Generate token
    const token = generateToken(admin._id.toString());

    return {
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
      token,
    };
  }

  /**
   * Get admin details
   */
  static async getAdmin(adminId) {
    await connectDB();

    const admin = await Admin.findById(adminId).select("-password");
    if (!admin) {
      throw {
        message: "Admin not found",
        statusCode: 404,
      };
    }

    return admin;
  }
}

export default AdminService;
