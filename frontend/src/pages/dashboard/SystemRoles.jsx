import React, { useEffect, useState } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";

function SystemRoles() {
  const [roles, setRoles] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [togglingId, setTogglingId] = useState(null);

  const [name, setName] = useState("");
  const [selectedPermissions, setSelectedPermissions] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const fetchData = async () => {
    try {
      setLoading(true);

      const [rolesResponse, permissionsResponse] = await Promise.all([
        api.get("/roles/system"),
        api.get("/permissions"),
      ]);

      setRoles(rolesResponse.data.roles || []);

      const systemPermissions = (
        permissionsResponse.data.permissions || []
      ).filter(
        (permission) =>
          permission.scope === "system" && permission.isActive !== false,
      );

      setPermissions(systemPermissions);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to load system roles",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openCreateModal = () => {
    setEditingId(null);
    setName("");
    setSelectedPermissions([]);
    setShowModal(true);
  };

  const openEditModal = (role) => {
    setEditingId(role._id);
    setName(role.name);

    setSelectedPermissions(
      (role.permissions || []).map((permission) =>
        typeof permission === "object" ? permission._id : permission,
      ),
    );

    setShowModal(true);
  };

  const closeModal = () => {
    if (saving) return;
    setShowModal(false);
    setEditingId(null);
    setName("");
    setSelectedPermissions([]);
  };

  const togglePermission = (permissionId) => {
    setSelectedPermissions((previous) =>
      previous.includes(permissionId)
        ? previous.filter((id) => id !== permissionId)
        : [...previous, permissionId],
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Please enter role name");
      return;
    }

    if (selectedPermissions.length === 0) {
      toast.error("Please select at least one permission");
      return;
    }

    try {
      setSaving(true);

      if (editingId) {
        await api.put(`/roles/system/${editingId}`, {
          name: name.trim(),
        });

        await api.put(`/roles/${editingId}/permissions`, {
          permissions: selectedPermissions,
        });

        toast.success("Role updated successfully");
      } else {
        const response = await api.post("/roles/system", {
          name: name.trim(),
        });

        const newRole = response.data.role;

        await api.put(`/roles/${newRole._id}/permissions`, {
          permissions: selectedPermissions,
        });

        toast.success("Role created with permissions successfully");
      }

      setShowModal(false);
      setName("");
      setSelectedPermissions([]);
      setEditingId(null);

      await fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (role) => {
    if (togglingId) return;

    try {
      setTogglingId(role._id);

      await api.put(`/roles/system/${role._id}`, {
        isActive: !role.isActive,
      });

      toast.success(
        `Role ${!role.isActive ? "activated" : "deactivated"} successfully`,
      );

      await fetchData();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update role status",
      );
    } finally {
      setTogglingId(null);
    }
  };

  const handleDelete = async () => {
    if (!deleteId || deleting) return;

    try {
      setDeleting(true);

      await api.delete(`/roles/system/${deleteId}`);

      toast.success("Role deleted successfully");
      setDeleteId(null);

      await fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete role");
    } finally {
      setDeleting(false);
    }
  };

  const activeRoles = roles.filter((role) => role.isActive).length;
  const inactiveRoles = roles.length - activeRoles;

  const filteredRoles = roles.filter((role) => {
    const matchesSearch = [
      role.name,
      role.slug,
      ...(role.permissions || []).map((permission) =>
        typeof permission === "object" ? permission.name : "",
      ),
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && role.isActive) ||
      (statusFilter === "inactive" && !role.isActive);

    return matchesSearch && matchesStatus;
  });

  const StatusToggle = ({ role }) => (
    <div className="flex items-center gap-2">
      <button
        type="button"
        role="switch"
        aria-checked={!!role.isActive}
        aria-label={`Turn ${role.name} ${role.isActive ? "off" : "on"}`}
        disabled={togglingId !== null}
        onClick={() => handleToggleStatus(role)}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition disabled:cursor-wait disabled:opacity-60 ${
          role.isActive ? "bg-blue-600" : "bg-slate-300"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${
            role.isActive ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>

      <span
        className={`text-xs font-semibold ${
          role.isActive ? "text-emerald-600" : "text-slate-400"
        }`}
      >
        {togglingId === role._id
          ? "Updating..."
          : role.isActive
            ? "Active"
            : "Inactive"}
      </span>
    </div>
  );

  const RolePermissions = ({ role }) => (
    <div className="flex flex-wrap gap-2">
      {role.permissions?.length > 0 ? (
        role.permissions.map((permission) => (
          <span
            key={typeof permission === "object" ? permission._id : permission}
            className="rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-medium text-blue-700"
          >
            {typeof permission === "object" ? permission.name : "Permission"}
          </span>
        ))
      ) : (
        <span className="text-xs text-slate-400">No permissions</span>
      )}
    </div>
  );

  const RoleActions = ({ role }) => (
    <div className="flex items-center gap-4">
      <button
        onClick={() => openEditModal(role)}
        className="text-sm font-semibold text-blue-600 hover:text-blue-800"
      >
        Edit
      </button>

      <button
        onClick={() => setDeleteId(role._id)}
        className="text-sm font-semibold text-rose-500 hover:text-rose-700"
      >
        Delete
      </button>
    </div>
  );

  return (
    <div className="w-full min-w-0 space-y-6 sm:space-y-7">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            System Roles
          </h2>
          <p className="mt-1 text-sm leading-6 text-slate-500">
            Manage platform roles and control their permissions.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:shadow-lg sm:w-auto"
        >
          <span className="text-lg leading-none">+</span>
          Create Role
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
        {[
          {
            title: "Total Roles",
            value: roles.length,
            subtitle: "Registered system roles",
            icon: "👥",
            bg: "bg-blue-50",
          },
          {
            title: "Active Roles",
            value: activeRoles,
            subtitle: "Currently enabled",
            icon: "✓",
            bg: "bg-emerald-50",
          },
          {
            title: "System Permissions",
            value: permissions.length,
            subtitle: "Available active permissions",
            icon: "🔐",
            bg: "bg-violet-50",
          },
        ].map((stat) => (
          <div
            key={stat.title}
            className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium text-slate-500">{stat.title}</p>
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${stat.bg} text-lg`}
              >
                {stat.icon}
              </span>
            </div>

            <h3 className="mt-3 text-3xl font-bold text-slate-900">
              {stat.value}
            </h3>

            <p className="mt-2 text-xs text-slate-400">{stat.subtitle}</p>
          </div>
        ))}
      </div>

      {/* Roles Section */}
      <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        {/* Toolbar */}
        <div className="flex flex-col gap-4 border-b border-slate-100 p-4 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="font-bold text-slate-800">All System Roles</h3>
            <p className="mt-1 text-xs text-slate-500">
              {filteredRoles.length} roles found · {inactiveRoles} inactive
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
            <div className="flex min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 sm:flex-1 lg:w-56">
              <span className="text-slate-400">⌕</span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search roles..."
                className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-500 sm:w-auto"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* Loading / Empty */}
        {loading ? (
          <div className="p-12 text-center sm:p-16">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
            <p className="mt-4 text-sm text-slate-500">
              Loading system roles...
            </p>
          </div>
        ) : filteredRoles.length === 0 ? (
          <div className="p-10 text-center sm:p-16">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-2xl">
              👥
            </div>
            <h3 className="mt-4 font-semibold text-slate-800">
              No system roles found
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Try changing your search or status filter.
            </p>
          </div>
        ) : (
          <>
            {/* Mobile Cards */}
            <div className="divide-y divide-slate-100 md:hidden">
              {filteredRoles.map((role) => (
                <div key={role._id} className="space-y-4 p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600">
                      {role.name?.slice(0, 2).toUpperCase()}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="break-words text-sm font-bold text-slate-800">
                        {role.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">System role</p>
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Permissions
                    </p>
                    <RolePermissions role={role} />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-3">
                    <div>
                      <p className="mb-1 text-xs text-slate-400">Status</p>
                      <StatusToggle role={role} />
                    </div>

                    <RoleActions role={role} />
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[800px] text-left">
                <thead>
                  <tr className="bg-slate-50/80 text-xs uppercase tracking-wider text-slate-400">
                    <th className="px-5 py-4 font-semibold">Role Name</th>
                    <th className="px-5 py-4 font-semibold">Permissions</th>
                    <th className="px-5 py-4 font-semibold">Status</th>
                    <th className="px-5 py-4 text-right font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredRoles.map((role) => (
                    <tr
                      key={role._id}
                      className="transition hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600">
                            {role.name?.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-800">
                              {role.name}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              System role
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-5">
                        <div className="max-w-lg">
                          <RolePermissions role={role} />
                        </div>
                      </td>

                      <td className="px-5 py-5">
                        <StatusToggle role={role} />
                      </td>

                      <td className="px-5 py-5">
                        <div className="flex justify-end">
                          <RoleActions role={role} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {!loading && roles.length > 0 && (
          <div className="border-t border-slate-100 px-4 py-4 sm:px-6">
            <p className="text-xs text-slate-400">
              Showing {filteredRoles.length} of {roles.length} system roles
            </p>
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5">
          <div className="my-auto max-h-[94dvh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-slate-100 bg-white px-5 py-4 sm:px-7 sm:py-5">
              <div className="min-w-0">
                <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                  {editingId ? "Edit System Role" : "Create System Role"}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Configure role name and access permissions.
                </p>
              </div>

              <button
                onClick={closeModal}
                disabled={saving}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-2xl text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                &times;
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-5 p-5 sm:space-y-6 sm:p-7"
            >
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Role Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Support Manager"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <label className="text-sm font-semibold text-slate-700">
                      Select Permissions
                    </label>
                    <p className="mt-1 text-xs text-slate-400">
                      Choose the permissions assigned to this role.
                    </p>
                  </div>

                  <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                    {selectedPermissions.length} selected
                  </span>
                </div>

                {permissions.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center text-sm text-slate-500 sm:p-6">
                    No active system permissions found. Create system
                    permissions first.
                  </div>
                ) : (
                  <div className="max-h-64 space-y-1 overflow-y-auto rounded-xl border border-slate-200 p-2 sm:max-h-72">
                    {permissions.map((permission) => {
                      const checked = selectedPermissions.includes(
                        permission._id,
                      );

                      return (
                        <label
                          key={permission._id}
                          className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition ${
                            checked
                              ? "border-blue-200 bg-blue-50/70"
                              : "border-transparent hover:bg-slate-50"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => togglePermission(permission._id)}
                            className="mt-1 h-4 w-4 shrink-0 accent-blue-600"
                          />

                          <div className="min-w-0 flex-1">
                            <p className="break-words text-sm font-semibold text-slate-800">
                              {permission.name}
                            </p>

                            <p className="mt-1 break-all text-xs text-slate-500">
                              {permission.slug} · {permission.module}
                            </p>

                            {permission.description && (
                              <p className="mt-1 break-words text-xs text-slate-400">
                                {permission.description}
                              </p>
                            )}
                          </div>

                          {checked && (
                            <span className="shrink-0 text-sm font-bold text-blue-600">
                              ✓
                            </span>
                          )}
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50 sm:py-2.5"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving || permissions.length === 0}
                  className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md disabled:cursor-not-allowed disabled:opacity-50 sm:py-2.5"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Role"
                      : "Create Role"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteId && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-7">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50">
              <svg
                className="h-7 w-7 text-rose-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 9v4m0 4h.01M10.3 3.9L1.8 18.5A2 2 0 003.5 21h17a2 2 0 001.7-2.5L13.7 3.9a2 2 0 00-3.4 0z"
                />
              </svg>
            </div>

            <h2 className="text-xl font-bold text-slate-900">
              Delete System Role?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Are you sure you want to delete this role? This action cannot be
              undone.
            </p>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={() => setDeleteId(null)}
                disabled={deleting}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50 sm:py-2.5"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                disabled={deleting}
                className="rounded-xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50 sm:py-2.5"
              >
                {deleting ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SystemRoles;
