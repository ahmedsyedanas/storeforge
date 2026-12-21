import express from "express";
import protect from "../middleware/authMiddleware.js";
import superAdminOnly from "../middleware/adminMiddleware.js";

import {
  createPermission,
  getAllPermissions,
  getPermissionById,
  updatePermission,
  deletePermission,
} from "../controllers/permissionController.js";

const router = express.Router();

router.post("/", protect, superAdminOnly, createPermission);
router.get("/", protect, superAdminOnly, getAllPermissions);
router.put("/:id", protect, superAdminOnly, updatePermission);
router.delete("/:id", protect, superAdminOnly, deletePermission);
router.get("/:id", protect, superAdminOnly, getPermissionById);

export default router;
