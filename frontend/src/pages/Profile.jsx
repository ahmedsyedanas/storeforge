import React from "react";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user } = useAuth();

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((part) => part.charAt(0))
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "U";

  const formattedRole = user?.role
    ? user.role.replace(/([A-Z])/g, " $1")
    : "User";

  return (
    <div className="w-full min-w-0 space-y-5 sm:space-y-7">
      {/* Page Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          My Profile
        </h2>
        <p className="mt-1 text-xs text-slate-500 sm:text-sm">
          View your personal information and account details.
        </p>
      </div>

      {/* Profile Banner */}
      <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm sm:rounded-2xl">
        <div className="relative h-28 bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-900 sm:h-36">
          <div className="absolute inset-0 overflow-hidden opacity-20">
            <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border-[30px] border-white/10" />
            <div className="absolute right-40 top-10 h-40 w-40 rounded-full border-[20px] border-white/10" />
          </div>
        </div>

        <div className="relative px-4 pb-5 sm:px-8 sm:pb-7">
          <div className="-mt-6 flex min-w-0 flex-col gap-4 sm:-mt-8 sm:flex-row sm:items-end sm:justify-between sm:gap-5">
            <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:gap-4">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border-4 border-white bg-gradient-to-br from-blue-500 to-indigo-600 text-2xl font-bold text-white shadow-lg sm:h-24 sm:w-24 sm:rounded-2xl sm:text-3xl">
                {initials}
              </div>

              <div className="min-w-0 pb-1">
                <h3 className="break-words text-lg font-bold text-slate-900 sm:text-xl">
                  {user?.name || "User"}
                </h3>
                <p className="mt-1 break-all text-xs text-slate-500 sm:text-sm">
                  {user?.email || "No email available"}
                </p>
              </div>
            </div>

            <div className="pb-1">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Account Active
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Account Information */}
      <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
        {/* Personal Information */}
        <div className="min-w-0 rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm sm:rounded-2xl sm:p-6 lg:col-span-2">
          <div className="mb-5 sm:mb-6">
            <h3 className="font-bold text-slate-800">Personal Information</h3>
            <p className="mt-1 text-xs text-slate-400">
              Your registered account information.
            </p>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            <div className="min-w-0 rounded-xl bg-slate-50 p-4">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M20 21a8 8 0 00-16 0m8-10a4 4 0 100-8 4 4 0 000 8z"
                  />
                </svg>
              </div>
              <p className="text-xs font-medium text-slate-400">Full Name</p>
              <p className="mt-1 break-words font-semibold text-slate-800">
                {user?.name || "Not available"}
              </p>
            </div>

            <div className="min-w-0 rounded-xl bg-slate-50 p-4">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M3 7l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <p className="text-xs font-medium text-slate-400">
                Email Address
              </p>
              <p className="mt-1 break-all font-semibold text-slate-800">
                {user?.email || "Not available"}
              </p>
            </div>
          </div>
        </div>

        {/* Account Overview */}
        <div className="min-w-0 rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm sm:rounded-2xl sm:p-6">
          <h3 className="font-bold text-slate-800">Account Overview</h3>
          <p className="mt-1 text-xs text-slate-400">
            Your current access level.
          </p>

          <div className="mt-5 rounded-xl border border-indigo-100 bg-indigo-50/70 p-4 sm:mt-6 sm:p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M9 12l2 2 4-4"
                />
              </svg>
            </div>

            <p className="mt-4 text-xs font-medium text-indigo-500">
              Account Role
            </p>
            <h4 className="mt-1 break-words text-lg font-bold capitalize text-indigo-950 sm:text-xl">
              {formattedRole}
            </h4>
            <p className="mt-2 text-xs leading-5 text-indigo-700/70">
              Your role determines which areas of the platform you can access.
            </p>
          </div>
        </div>
      </div>

      {/* Security Information */}
      <div className="flex min-w-0 flex-col gap-3 rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:gap-4 sm:rounded-2xl sm:p-6">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              d="M9 12l2 2 4-4"
            />
          </svg>
        </div>

        <div className="min-w-0">
          <h3 className="text-sm font-bold text-slate-800">Account Security</h3>
          <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
            Your profile information is displayed from your authenticated
            account.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Profile;
