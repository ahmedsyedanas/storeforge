import Restaurant from "../models/Restaurant.js";

export const createRestaurant = async (req, res) => {
  try {
    const { name, description, logo, address, phone } = req.body;

    // Required fields validation
    if (!name || !address || !phone) {
      return res.status(400).json({
        success: false,
        message: "Name, address and phone are required.",
      });
    }

    // Generate URL-friendly slug
    const baseSlug = name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    let slug = baseSlug;
    let counter = 1;

    // Ensure slug is unique
    while (await Restaurant.findOne({ slug })) {
      slug = `${baseSlug}-${counter}`;
      counter++;
    }

    // Create restaurant
    const restaurant = await Restaurant.create({
      ownerId: req.user.id,
      name,
      slug,
      description,
      logo,
      address,
      phone,
      status: "pending",
    });

    return res.status(201).json({
      success: true,
      message:
        "Restaurant registered successfully. Waiting for admin approval.",
      restaurant,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to register restaurant.",
      error: error.message,
    });
  }
};

export const getMyRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find({
      ownerId: req.user.id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: restaurants.length,
      restaurants,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch restaurants.",
      error: error.message,
    });
  }
};

export const getRestaurantById = async (req, res) => {
  try {
    const restaurant = await Restaurant.findOne({
      _id: req.params.id,
      ownerId: req.user.id,
    });

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: "Restaurant not found.",
      });
    }

    return res.status(200).json({
      success: true,
      restaurant,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch restaurant.",
      error: error.message,
    });
  }
};

export const updateRestaurant = async (req, res) => {
  try {
    const { name, description, logo, address, phone } = req.body;

    const restaurant = await Restaurant.findOne({
      _id: req.params.id,
      ownerId: req.user.id,
    });

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: "Restaurant not found.",
      });
    }

    if (name !== undefined) restaurant.name = name;
    if (description !== undefined) restaurant.description = description;
    if (logo !== undefined) restaurant.logo = logo;
    if (address !== undefined) restaurant.address = address;
    if (phone !== undefined) restaurant.phone = phone;

    await restaurant.save();

    return res.status(200).json({
      success: true,
      message: "Restaurant updated successfully.",
      restaurant,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update restaurant.",
      error: error.message,
    });
  }
};

export const getAllRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find()
      .populate("ownerId", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: restaurants.length,
      restaurants,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch restaurants.",
      error: error.message,
    });
  }
};
