import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/common/Sidebar";
import ProfileDropdown from "../components/common/ProfileDropdown";

function DashboardLayout() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Sidebar />

      <main className="ml-64 min-h-screen">
        <header className="flex h-16 items-center justify-end border-b border-slate-200 bg-white px-8">
          <ProfileDropdown />
        </header>

        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default DashboardLayout;
