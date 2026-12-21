import User from "../models/User.js";
import RestaurantMembership from "../models/RestaurantMembership.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Register Owner
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase(),
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "owner",
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    return res.status(201).json({
      success: true,
      message: "Registration successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        memberships: [],
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Login User
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase(),
    });

    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // let customRole = null;

    // if (user.customRole) {
    //   customRole = await Role.findOne({
    //     _id: user.customRole,
    //     isActive: true,
    //   }).populate("permissions", "name slug module");
    // }

    const memberships = await RestaurantMembership.find({
      userId: user._id,
      isActive: true,
    })
      .populate("restaurantId", "name slug status")
      .populate({
        path: "roleId",
        match: { isActive: true },
        select: "name slug scope permissions",
        populate: {
          path: "permissions",
          select: "name slug module scope",
        },
      });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        memberships: memberships.filter(
          (membership) => membership.restaurantId && membership.roleId,
        ),
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Logged-in User Profile

export const getProfile = async (req, res) => {
  try {
    const memberships = await RestaurantMembership.find({
      userId: req.user._id,
      isActive: true,
    })
      .populate("restaurantId", "name slug status")
      .populate({
        path: "roleId",
        match: { isActive: true },
        select: "name slug scope permissions",
        populate: {
          path: "permissions",
          select: "name slug module scope",
        },
      });

    return res.status(200).json({
      success: true,
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
        memberships: memberships.filter(
          (membership) => membership.restaurantId && membership.roleId,
        ),
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
