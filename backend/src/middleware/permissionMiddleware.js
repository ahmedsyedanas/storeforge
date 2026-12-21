import Role from "../models/Role.js";

const authorize = (permissionSlug) => {
  return async (req, res, next) => {
    try {
      // Super Admin has full access
      if (req.user && req.user.role === "superadmin") {
        return next();
      }

      if (!req.user || !req.user.customRole) {
        return res.status(403).json({
          success: false,
          message: "Access denied. No role assigned.",
        });
      }

      const role = await Role.findOne({
        _id: req.user.customRole,
        isActive: true,
      }).populate("permissions", "slug");

      if (!role) {
        return res.status(403).json({
          success: false,
          message: "Assigned role is inactive or not found.",
        });
      }

      const hasPermission = role.permissions.some(
        (permission) => permission.slug === permissionSlug,
      );

      if (!hasPermission) {
        return res.status(403).json({
          success: false,
          message: "Access denied. Permission required.",
        });
      }

      next();
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };
};

export default authorize;
