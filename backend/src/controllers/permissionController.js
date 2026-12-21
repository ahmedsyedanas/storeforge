import Permission from "../models/Permission.js";

export const createPermission = async (req, res) => {
  try {
    const { name, slug, description, module, scope } = req.body;

    if (!name || !module || !scope) {
      return res.status(400).json({
        success: false,
        message: "Name, module and scope are required",
      });
    }

    if (!["system", "business"].includes(scope)) {
      return res.status(400).json({
        success: false,
        message: "Scope must be system or business",
      });
    }

    const permissionSlug = slug
      ? slug.trim().toLowerCase()
      : name.trim().toLowerCase().replace(/\s+/g, "-");

    const existingPermission = await Permission.findOne({
      $or: [{ name: name.trim() }, { slug: permissionSlug }],
    });

    if (existingPermission) {
      return res.status(409).json({
        success: false,
        message: "Permission already exists",
      });
    }

    const permission = await Permission.create({
      name: name.trim(),
      slug: permissionSlug,
      description: description || "",
      module: module.trim().toLowerCase(),
      scope,
    });

    return res.status(201).json({
      success: true,
      message: "Permission created successfully",
      permission,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllPermissions = async (req, res) => {
  try {
    const permissions = await Permission.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: permissions.length,
      permissions,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updatePermission = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, slug, description, module, scope, isActive } = req.body;

    const permission = await Permission.findById(id);

    if (!permission) {
      return res.status(404).json({
        success: false,
        message: "Permission not found",
      });
    }

    if (scope && !["system", "business"].includes(scope)) {
      return res.status(400).json({
        success: false,
        message: "Scope must be system or business",
      });
    }

    if (isActive !== undefined && typeof isActive !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isActive must be true or false",
      });
    }

    if (name !== undefined) permission.name = name.trim();
    if (slug !== undefined) {
      permission.slug = slug.trim().toLowerCase();
    }
    if (description !== undefined) {
      permission.description = description;
    }
    if (module !== undefined) {
      permission.module = module.trim().toLowerCase();
    }
    if (scope !== undefined) permission.scope = scope;
    if (isActive !== undefined) permission.isActive = isActive;

    await permission.save();

    return res.status(200).json({
      success: true,
      message: "Permission updated successfully",
      permission,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deletePermission = async (req, res) => {
  try {
    const { id } = req.params;

    const permission = await Permission.findById(id);

    if (!permission) {
      return res.status(404).json({
        success: false,
        message: "Permission not found",
      });
    }

    await Permission.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Permission deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getPermissionById = async (req, res) => {
  try {
    const { id } = req.params;

    const permission = await Permission.findById(id);

    if (!permission) {
      return res.status(404).json({
        success: false,
        message: "Permission not found",
      });
    }

    return res.status(200).json({
      success: true,
      permission,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
