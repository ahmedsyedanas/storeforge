import mongoose from "mongoose";

const restaurantMembershipSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    restaurantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
    },

    roleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Role",
      required: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

// One user can have only one membership per restaurant
restaurantMembershipSchema.index(
  { userId: 1, restaurantId: 1 },
  { unique: true },
);

const RestaurantMembership = mongoose.model(
  "RestaurantMembership",
  restaurantMembershipSchema,
);

export default RestaurantMembership;
