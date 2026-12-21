import express from "express";
import protect from "../middleware/authMiddleware.js";
import superAdminOnly from "../middleware/adminMiddleware.js";

import {
  createRestaurant,
  getMyRestaurants,
  getRestaurantById,
  updateRestaurant,
  getAllRestaurants,
} from "../controllers/restaurantController.js";
const router = express.Router();

// POST /api/restaurants
router.post("/", protect, createRestaurant);
// GET /api/restaurants/my
router.get("/my", protect, getMyRestaurants);

// GET /api/restaurants/:id
router.get("/:id", protect, getRestaurantById);

// PUT /api/restaurants/:id
router.put("/:id", protect, updateRestaurant);

// GET /api/restaurants/admin/all
router.get("/admin/all", protect, superAdminOnly, getAllRestaurants);
export default router;
