import express from "express";
import {
  registerUser,
  loginUser,
  getProfile,
} from "../controllers/authController.js";

import protect from "../middleware/authMiddleware.js";
const router = express.Router();

// POST /api/auth/register
router.post("/register", registerUser);
// POST /api/auth/login
router.post("/login", loginUser);
// GET /api/auth/profile
router.get("/profile", protect, getProfile);

export default router;
