import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/common/Sidebar";
import ProfileDropdown from "../components/common/ProfileDropdown";

function DashboardLayout() {
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname.split("/").filter(Boolean).pop();

    const titles = {
      dashboard: "Overview",
      products: "Products",
      profile: "My Profile",
      permissions: "Permissions",
      roles: "System Roles",
      users: "User Management",
      restaurants: "Restaurants",
      orders: "Orders",
      categories: "Categories",
      settings: "Store Settings",
    };

    return titles[path] || "Dashboard";
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />

      <main className="min-h-screen lg:ml-64">
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200/80 bg-white/90 pl-16 pr-4 backdrop-blur-xl sm:pl-20 sm:pr-6 lg:px-8">
          <div className="min-w-0">
            <p className="hidden text-xs font-medium uppercase tracking-[0.15em] text-slate-400 sm:block">
              StoreForge Workspace
            </p>

            <h1 className="truncate text-base font-bold tracking-tight text-slate-800 sm:mt-1 sm:text-lg">
              {getPageTitle()}
            </h1>
          </div>

          <div className="ml-3 flex shrink-0 items-center gap-2 sm:gap-5">
            <div className="hidden items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 md:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
              <span className="text-xs font-semibold text-emerald-700">
                System Online
              </span>
            </div>

            <div className="hidden h-8 w-px bg-slate-200 sm:block"></div>

            <ProfileDropdown />
          </div>
        </header>

        <div className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default DashboardLayout;
