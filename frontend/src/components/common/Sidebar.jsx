import React from "react";
import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Products", path: "/dashboard/products" },
    { name: "Orders", path: "/dashboard/orders" },
    { name: "Categories", path: "/dashboard/categories" },
    { name: "Store Settings", path: "/dashboard/settings" },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-slate-900 p-6 text-white">
      <h1 className="text-2xl font-bold">StoreForge</h1>

      <nav className="mt-10 space-y-3">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === "/dashboard"}
            className={({ isActive }) =>
              `block rounded-lg px-4 py-3 transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
