import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import User from "../models/User.js";

dotenv.config();

const createSuperAdmin = async () => {
  try {
    await connectDB();

    // Check whether a Super Admin already exists
    const existingSuperAdmin = await User.findOne({
      role: "superadmin",
    });

    if (existingSuperAdmin) {
      console.log("Super Admin already exists. Creation stopped.");
      return;
    }

    // Validate environment credentials
    const { SUPERADMIN_NAME, SUPERADMIN_EMAIL, SUPERADMIN_PASSWORD } =
      process.env;

    if (!SUPERADMIN_NAME || !SUPERADMIN_EMAIL || !SUPERADMIN_PASSWORD) {
      throw new Error("Super Admin environment variables are missing.");
    }

    if (SUPERADMIN_PASSWORD.length < 12) {
      throw new Error("Super Admin password must be at least 12 characters.");
    }

    // Prevent converting an existing account
    const existingUser = await User.findOne({
      email: SUPERADMIN_EMAIL.toLowerCase(),
    });

    if (existingUser) {
      throw new Error(
        "This email already belongs to another account. Use a new email.",
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(SUPERADMIN_PASSWORD, 12);

    // Create Super Admin
    await User.create({
      name: SUPERADMIN_NAME,
      email: SUPERADMIN_EMAIL,
      password: hashedPassword,
      role: "superadmin",
      isActive: true,
    });

    console.log("Super Admin created successfully!");
  } catch (error) {
    console.error("Seeder error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createSuperAdmin();
