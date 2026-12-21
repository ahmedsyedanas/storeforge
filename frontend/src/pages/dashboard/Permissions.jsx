import React, { useEffect, useState } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";

function Permissions() {
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [togglingId, setTogglingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [scopeFilter, setScopeFilter] = useState("all");

  const initialForm = {
    name: "",
    slug: "",
    description: "",
    module: "",
    scope: "system",
  };

  const [formData, setFormData] = useState(initialForm);

  const fetchPermissions = async () => {
    try {
      setLoading(true);
      const response = await api.get("/permissions");
      setPermissions(response.data.permissions || []);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to load permissions",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPermissions();
  }, []);

  const handleToggleStatus = async (permission) => {
    if (togglingId) return;

    try {
      setTogglingId(permission._id);

      const newStatus = permission.isActive === false;

      await api.put(`/permissions/${permission._id}`, {
        isActive: newStatus,
      });

      setPermissions((prev) =>
        prev.map((item) =>
          item._id === permission._id ? { ...item, isActive: newStatus } : item,
        ),
      );

      toast.success(
        newStatus
          ? "Permission activated successfully!"
          : "Permission deactivated successfully!",
      );
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update status");
    } finally {
      setTogglingId(null);
    }
  };

  const handleCreate = () => {
    setEditingId(null);
    setFormData(initialForm);
    setShowModal(true);
  };

  const handleEdit = (permission) => {
    setEditingId(permission._id);

    setFormData({
      name: permission.name || "",
      slug: permission.slug || "",
      description: permission.description || "",
      module: permission.module || "",
      scope: permission.scope || "system",
    });

    setShowModal(true);
  };

  const handleCloseModal = () => {
    if (saving) return;
    setShowModal(false);
    setEditingId(null);
    setFormData(initialForm);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving) return;

    try {
      setSaving(true);

      if (editingId) {
        await api.put(`/permissions/${editingId}`, formData);
        toast.success("Permission updated successfully!");
      } else {
        await api.post("/permissions", formData);
        toast.success("Permission created successfully!");
      }

      setShowModal(false);
      setEditingId(null);
      setFormData(initialForm);
      await fetchPermissions();
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId || deleting) return;

    try {
      setDeleting(true);
      await api.delete(`/permissions/${deleteId}`);

      toast.success("Permission deleted successfully!");
      setDeleteId(null);
      await fetchPermissions();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to delete permission",
      );
    } finally {
      setDeleting(false);
    }
  };

  const activeCount = permissions.filter(
    (item) => item.isActive !== false,
  ).length;

  const inactiveCount = permissions.length - activeCount;

  const filteredPermissions = permissions.filter((permission) => {
    const matchesSearch = [
      permission.name,
      permission.slug,
      permission.module,
      permission.description,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesScope =
      scopeFilter === "all" || permission.scope === scopeFilter;

    return matchesSearch && matchesScope;
  });

  const PermissionActions = ({ permission }) => (
    <div className="flex items-center gap-4">
      <button
        onClick={() => handleEdit(permission)}
        className="text-sm font-semibold text-blue-600 hover:text-blue-800"
      >
        Edit
      </button>

      <button
        onClick={() => setDeleteId(permission._id)}
        className="text-sm font-semibold text-rose-500 hover:text-rose-700"
      >
        Delete
      </button>
    </div>
  );

  const StatusToggle = ({ permission }) => {
    const isActive = permission.isActive !== false;

    return (
      <div className="flex items-center gap-2">
        <button
          type="button"
          role="switch"
          aria-checked={isActive}
          aria-label={`Turn ${permission.name} ${isActive ? "off" : "on"}`}
          onClick={() => handleToggleStatus(permission)}
          disabled={togglingId !== null}
          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition disabled:opacity-60 ${
            isActive ? "bg-blue-600" : "bg-slate-300"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${
              isActive ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>

        <span
          className={`text-xs font-semibold ${
            isActive ? "text-emerald-600" : "text-slate-400"
          }`}
        >
          {isActive ? "Active" : "Inactive"}
        </span>
      </div>
    );
  };

  const ScopeBadge = ({ scope }) => (
    <span
      className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
        scope === "system"
          ? "bg-violet-50 text-violet-700"
          : "bg-blue-50 text-blue-700"
      }`}
    >
      {scope}
    </span>
  );

  return (
    <div className="w-full min-w-0 space-y-6 sm:space-y-7">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Permissions
          </h2>
          <p className="mt-1 text-sm leading-6 text-slate-500">
            Control access and manage permissions across your platform.
          </p>
        </div>

        <button
          onClick={handleCreate}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:shadow-lg sm:w-auto"
        >
          <span className="text-lg leading-none">+</span>
          Create Permission
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
        {[
          {
            title: "Total Permissions",
            value: permissions.length,
            subtitle: "All registered permissions",
            icon: "🔐",
            bg: "bg-blue-50",
          },
          {
            title: "Active Permissions",
            value: activeCount,
            subtitle: "Currently enabled",
            icon: "✓",
            bg: "bg-emerald-50",
          },
          {
            title: "Inactive Permissions",
            value: inactiveCount,
            subtitle: "Currently disabled",
            icon: "⏸",
            bg: "bg-amber-50",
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

      {/* Permissions */}
      <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        {/* Toolbar */}
        <div className="flex flex-col gap-4 border-b border-slate-100 p-4 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="font-bold text-slate-800">All Permissions</h3>
            <p className="mt-1 text-xs text-slate-500">
              {filteredPermissions.length} permissions found
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
            <div className="flex min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 sm:flex-1 lg:w-56">
              <span className="text-slate-400">⌕</span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search permissions..."
                className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
            </div>

            <select
              value={scopeFilter}
              onChange={(e) => setScopeFilter(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-500 sm:w-auto"
            >
              <option value="all">All Scopes</option>
              <option value="system">System</option>
              <option value="business">Business</option>
            </select>
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="p-12 text-center sm:p-16">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
            <p className="mt-4 text-sm text-slate-500">
              Loading permissions...
            </p>
          </div>
        ) : filteredPermissions.length === 0 ? (
          <div className="p-10 text-center sm:p-16">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-2xl">
              🔐
            </div>
            <h3 className="mt-4 font-semibold text-slate-800">
              No permissions found
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Try changing your search or scope filter.
            </p>
          </div>
        ) : (
          <>
            {/* Mobile Cards */}
            <div className="divide-y divide-slate-100 md:hidden">
              {filteredPermissions.map((permission) => (
                <div key={permission._id} className="space-y-4 p-4">
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      🔐
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="break-words text-sm font-bold text-slate-800">
                        {permission.name}
                      </h4>
                      <code className="mt-1 block break-all text-xs text-slate-500">
                        {permission.slug}
                      </code>
                    </div>

                    <ScopeBadge scope={permission.scope} />
                  </div>

                  <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3">
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Module</p>
                      <p className="mt-1 break-words text-sm font-medium text-slate-700">
                        {permission.module || "-"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">Status</p>
                      <div className="mt-1">
                        <StatusToggle permission={permission} />
                      </div>
                    </div>
                  </div>

                  {permission.description && (
                    <p className="break-words text-sm leading-5 text-slate-500">
                      {permission.description}
                    </p>
                  )}

                  <div className="flex justify-end border-t border-slate-100 pt-3">
                    <PermissionActions permission={permission} />
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[950px] text-left">
                <thead>
                  <tr className="bg-slate-50/80 text-xs uppercase tracking-wider text-slate-400">
                    <th className="px-5 py-4 font-semibold">Permission</th>
                    <th className="px-5 py-4 font-semibold">Slug</th>
                    <th className="px-5 py-4 font-semibold">Module</th>
                    <th className="px-5 py-4 font-semibold">Scope</th>
                    <th className="px-5 py-4 font-semibold">Status</th>
                    <th className="px-5 py-4 font-semibold">Description</th>
                    <th className="px-5 py-4 text-right font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredPermissions.map((permission) => (
                    <tr
                      key={permission._id}
                      className="transition hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-5">
                        <span className="text-sm font-semibold text-slate-800">
                          {permission.name}
                        </span>
                      </td>

                      <td className="px-5 py-5">
                        <code className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">
                          {permission.slug}
                        </code>
                      </td>

                      <td className="px-5 py-5 text-sm text-slate-600">
                        {permission.module}
                      </td>

                      <td className="px-5 py-5">
                        <ScopeBadge scope={permission.scope} />
                      </td>

                      <td className="px-5 py-5">
                        <StatusToggle permission={permission} />
                      </td>

                      <td className="max-w-xs px-5 py-5 text-sm text-slate-500">
                        <p className="truncate">
                          {permission.description || "-"}
                        </p>
                      </td>

                      <td className="px-5 py-5">
                        <div className="justify-end">
                          <PermissionActions permission={permission} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {!loading && permissions.length > 0 && (
          <div className="border-t border-slate-100 px-4 py-4 sm:px-6">
            <p className="text-xs text-slate-400">
              Showing {filteredPermissions.length} of {permissions.length}{" "}
              permissions
            </p>
          </div>
        )}
      </div>

      {/* Create / Update Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5">
          <div className="my-auto max-h-[94dvh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-slate-100 bg-white px-5 py-4 sm:px-7 sm:py-5">
              <div className="min-w-0">
                <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                  {editingId ? "Update Permission" : "Create Permission"}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Configure permission details and access scope.
                </p>
              </div>

              <button
                onClick={handleCloseModal}
                disabled={saving}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-2xl text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                &times;
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 p-5 sm:space-y-5 sm:p-7"
            >
              {[
                {
                  label: "Permission Name",
                  name: "name",
                  placeholder: "Create User",
                  required: true,
                },
                {
                  label: "Slug",
                  name: "slug",
                  placeholder: "users.create",
                },
                {
                  label: "Module",
                  name: "module",
                  placeholder: "users",
                  required: true,
                },
              ].map((field) => (
                <div key={field.name}>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    {field.label}
                  </label>
                  <input
                    type="text"
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    required={field.required}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              ))}

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Scope
                </label>
                <select
                  name="scope"
                  value={formData.scope}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                >
                  <option value="system">System</option>
                  <option value="business">Business</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe this permission..."
                  rows="3"
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  disabled={saving}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50 sm:py-2.5"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md disabled:cursor-not-allowed disabled:opacity-60 sm:py-2.5"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Permission"
                      : "Create Permission"}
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
              Delete Permission?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Are you sure you want to delete this permission? This action
              cannot be undone.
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

export default Permissions;
