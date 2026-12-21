import mongoose from "mongoose";
import Role from "../models/Role.js";
import Restaurant from "../models/Restaurant.js";
import Permission from "../models/Permission.js";
import RestaurantMembership from "../models/RestaurantMembership.js";

// Create System Role (Super Admin only)
export const createSystemRole = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Role name is required",
      });
    }

    const trimmedName = name.trim();
    const slug = trimmedName.toLowerCase().replace(/\s+/g, "-");

    const existingRole = await Role.findOne({
      scope: "system",
      $or: [{ name: trimmedName }, { slug }],
    });

    if (existingRole) {
      return res.status(409).json({
        success: false,
        message: "System role already exists",
      });
    }

    const role = await Role.create({
      name: trimmedName,
      slug,
      description: description || "",
      scope: "system",
      restaurantId: null,
      createdBy: req.user._id,
      permissions: [],
    });

    return res.status(201).json({
      success: true,
      message: "System role created successfully",
      role,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All System Roles (Super Admin only)
export const getSystemRoles = async (req, res) => {
  try {
    const roles = await Role.find({ scope: "system" })
      .populate("permissions", "name slug module scope isActive")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: roles.length,
      roles,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single System Role (Super Admin only)
export const getSystemRoleById = async (req, res) => {
  try {
    const { roleId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(roleId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role ID",
      });
    }

    const role = await Role.findOne({
      _id: roleId,
      scope: "system",
    }).populate("permissions", "name slug module scope isActive");

    if (!role) {
      return res.status(404).json({
        success: false,
        message: "System role not found",
      });
    }

    return res.status(200).json({
      success: true,
      role,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update System Role (Super Admin only)
export const updateSystemRole = async (req, res) => {
  try {
    const { roleId } = req.params;
    const { name, description, isActive } = req.body;

    if (!mongoose.Types.ObjectId.isValid(roleId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role ID",
      });
    }

    if (
      name === undefined &&
      description === undefined &&
      isActive === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Nothing to update",
      });
    }

    const role = await Role.findOne({
      _id: roleId,
      scope: "system",
    });

    if (!role) {
      return res.status(404).json({
        success: false,
        message: "System role not found",
      });
    }

    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Role name is required",
        });
      }

      const trimmedName = name.trim();
      const slug = trimmedName.toLowerCase().replace(/\s+/g, "-");

      const existingRole = await Role.findOne({
        _id: { $ne: roleId },
        scope: "system",
        $or: [{ name: trimmedName }, { slug }],
      });

      if (existingRole) {
        return res.status(409).json({
          success: false,
          message: "Another system role already uses this name",
        });
      }

      role.name = trimmedName;
      role.slug = slug;
    }

    if (description !== undefined) {
      role.description = description;
    }

    if (isActive !== undefined) {
      if (typeof isActive !== "boolean") {
        return res.status(400).json({
          success: false,
          message: "isActive must be true or false",
        });
      }

      role.isActive = isActive;
    }

    await role.save();
    await role.populate("permissions", "name slug module scope isActive");

    return res.status(200).json({
      success: true,
      message: "System role updated successfully",
      role,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete System Role (Super Admin only)
export const deleteSystemRole = async (req, res) => {
  try {
    const { roleId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(roleId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role ID",
      });
    }

    const role = await Role.findOne({
      _id: roleId,
      scope: "system",
    });

    if (!role) {
      return res.status(404).json({
        success: false,
        message: "System role not found",
      });
    }

    const assignedMembership = await RestaurantMembership.exists({
      roleId: role._id,
    });

    if (assignedMembership) {
      return res.status(400).json({
        success: false,
        message:
          "This role is assigned to restaurant members and cannot be deleted",
      });
    }

    await role.deleteOne();

    return res.status(200).json({
      success: true,
      message: "System role deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create Business Role (Restaurant Owner only)
export const createBusinessRole = async (req, res) => {
  try {
    const { name, description } = req.body;
    const { restaurantId } = req.params;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Role name is required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(restaurantId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid restaurant ID",
      });
    }

    const restaurant = await Restaurant.findOne({
      _id: restaurantId,
      ownerId: req.user._id,
    });

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: "Restaurant not found or access denied",
      });
    }

    const trimmedName = name.trim();
    const slug = trimmedName.toLowerCase().replace(/\s+/g, "-");

    const existingRole = await Role.findOne({
      scope: "business",
      restaurantId,
      $or: [{ name: trimmedName }, { slug }],
    });

    if (existingRole) {
      return res.status(409).json({
        success: false,
        message: "Role already exists in this restaurant",
      });
    }

    const role = await Role.create({
      name: trimmedName,
      slug,
      description: description || "",
      scope: "business",
      restaurantId,
      createdBy: req.user._id,
      permissions: [],
    });

    return res.status(201).json({
      success: true,
      message: "Business role created successfully",
      role,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Assign Permissions to Role
export const assignPermissionsToRole = async (req, res) => {
  try {
    const { roleId } = req.params;
    const { permissions } = req.body;

    if (!mongoose.Types.ObjectId.isValid(roleId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role ID",
      });
    }

    if (!Array.isArray(permissions)) {
      return res.status(400).json({
        success: false,
        message: "Permissions must be an array",
      });
    }

    if (!permissions.every((id) => mongoose.Types.ObjectId.isValid(id))) {
      return res.status(400).json({
        success: false,
        message: "Invalid permission ID",
      });
    }

    const role = await Role.findById(roleId);

    if (!role) {
      return res.status(404).json({
        success: false,
        message: "Role not found",
      });
    }

    if (role.scope === "system") {
      if (req.user.role !== "superadmin") {
        return res.status(403).json({
          success: false,
          message: "Only Super Admin can manage system roles",
        });
      }
    }

    if (role.scope === "business") {
      const restaurant = await Restaurant.findOne({
        _id: role.restaurantId,
        ownerId: req.user._id,
      });

      if (!restaurant) {
        return res.status(403).json({
          success: false,
          message: "You cannot manage this restaurant role",
        });
      }
    }

    const uniquePermissions = [...new Set(permissions)];

    const foundPermissions = await Permission.find({
      _id: { $in: uniquePermissions },
      scope: role.scope,
      isActive: true,
    });

    if (foundPermissions.length !== uniquePermissions.length) {
      return res.status(400).json({
        success: false,
        message:
          "Some permissions are invalid, inactive, or have the wrong scope",
      });
    }

    role.permissions = uniquePermissions;
    await role.save();

    await role.populate("permissions", "name slug module scope isActive");

    return res.status(200).json({
      success: true,
      message: "Permissions assigned successfully",
      role,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
