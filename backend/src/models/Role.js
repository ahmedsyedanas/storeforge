import mongoose from "mongoose";

const roleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    scope: {
      type: String,
      enum: ["system", "business"],
      required: true,
    },

    restaurantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
      default: null,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    permissions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Permission",
      },
    ],

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

// System roles: unique name and slug
roleSchema.index(
  { slug: 1 },
  {
    unique: true,
    partialFilterExpression: { scope: "system" },
  },
);

roleSchema.index(
  { name: 1 },
  {
    unique: true,
    partialFilterExpression: { scope: "system" },
  },
);

// Business roles: unique within each restaurant
roleSchema.index(
  { restaurantId: 1, slug: 1 },
  {
    unique: true,
    partialFilterExpression: { scope: "business" },
  },
);

roleSchema.index(
  { restaurantId: 1, name: 1 },
  {
    unique: true,
    partialFilterExpression: { scope: "business" },
  },
);

const Role = mongoose.model("Role", roleSchema);

export default Role;
