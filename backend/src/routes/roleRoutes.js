import express from "express";
import protect from "../middleware/authMiddleware.js";
import superAdminOnly from "../middleware/adminMiddleware.js";

import {
  createSystemRole,
  getSystemRoles,
  getSystemRoleById,
  updateSystemRole,
  deleteSystemRole,
  createBusinessRole,
  assignPermissionsToRole,
} from "../controllers/roleController.js";

const router = express.Router();

// System Roles - Super Admin only
router.post("/system", protect, superAdminOnly, createSystemRole);
router.get("/system", protect, superAdminOnly, getSystemRoles);
router.get("/system/:roleId", protect, superAdminOnly, getSystemRoleById);
router.put("/system/:roleId", protect, superAdminOnly, updateSystemRole);
router.delete("/system/:roleId", protect, superAdminOnly, deleteSystemRole);

// Business Role - Restaurant Owner
router.post("/business/:restaurantId", protect, createBusinessRole);

// Assign Permissions to Role
router.put("/:roleId/permissions", protect, assignPermissionsToRole);

export default router;
