import React from "react";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user } = useAuth();

  return (
    <div className="max-w-3xl">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">My Profile</h1>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-700">
          {user?.name?.charAt(0).toUpperCase()}
        </div>

        <div className="space-y-5">
          <div>
            <p className="text-sm text-slate-500">Full Name</p>
            <p className="font-semibold text-slate-800">{user?.name}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Email Address</p>
            <p className="font-semibold text-slate-800">{user?.email}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Account Role</p>
            <p className="font-semibold capitalize text-slate-800">
              {user?.role}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
