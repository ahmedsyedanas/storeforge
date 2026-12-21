import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { AnimatePresence, motion } from "framer-motion";

const Icon = ({ name }) => {
  const icons = {
    dashboard: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    restaurants: (
      <>
        <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" />
        <path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01M16 13v.01M16 16v.01M16 19v.01" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    roles: (
      <>
        <circle cx="12" cy="8" r="6" />
        <path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5" />
      </>
    ),
    products: (
      <>
        <path d="m21 8-9-5-9 5 9 5 9-5Z" />
        <path d="M3 8v9l9 5 9-5V8M12 13v9" />
      </>
    ),
    orders: (
      <>
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
        <path d="M3 6h18M16 10a4 4 0 0 1-8 0" />
      </>
    ),
    categories: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-2 .8l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-2-.8l-1.7.7-1.4-2.4 1.4-1.1a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 2-.8l.3-1.8h2.8l.3 1.8a8 8 0 0 1 2 .8l1.7-.7 1.4 2.4-1.4 1.1a8 8 0 0 1 0 2Z" />
      </>
    ),
  };

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name]}
    </svg>
  );
};

const menuVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const linkVariants = {
  hidden: {
    opacity: 0,
    x: -15,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

function Sidebar() {
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isSuperAdmin = user?.role === "superadmin";

  const adminMenuItems = [
    { name: "Overview", path: "/dashboard", icon: "dashboard" },
    { name: "Users", path: "/dashboard/users", icon: "users" },
    {
      name: "Restaurants",
      path: "/dashboard/restaurants",
      icon: "restaurants",
    },
    { name: "Permissions", path: "/dashboard/permissions", icon: "shield" },
    { name: "System Roles", path: "/dashboard/roles", icon: "roles" },
  ];

  const ownerMenuItems = [
    { name: "Overview", path: "/dashboard", icon: "dashboard" },
    { name: "Products", path: "/dashboard/products", icon: "products" },
    { name: "Orders", path: "/dashboard/orders", icon: "orders" },
    { name: "Categories", path: "/dashboard/categories", icon: "categories" },
    { name: "Store Settings", path: "/dashboard/settings", icon: "settings" },
  ];

  const menuItems = isSuperAdmin ? adminMenuItems : ownerMenuItems;

  return (
    <>
      {/* Mobile Menu Button */}
      <motion.button
        type="button"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={mobileOpen}
        whileTap={{ scale: 0.9 }}
        className="fixed left-4 top-4 z-[60] flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-md transition hover:bg-slate-50 lg:hidden"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.svg
            key={mobileOpen ? "close" : "menu"}
            initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
            transition={{ duration: 0.2 }}
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {mobileOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </motion.svg>
        </AnimatePresence>
      </motion.button>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.button
            type="button"
            aria-label="Close navigation overlay"
            onClick={() => setMobileOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-[100dvh] w-64 flex-col border-r border-slate-800 bg-[#101827] text-white transition-transform duration-300 ease-in-out ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex h-[76px] shrink-0 items-center gap-3 border-b border-white/10 px-6"
        >
          <motion.div
            whileHover={{ rotate: 12, scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-lg font-black shadow-lg shadow-blue-900/40"
          >
            S
          </motion.div>

          <div>
            <h1 className="text-xl font-bold tracking-tight">StoreForge</h1>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400">
              SaaS Platform
            </p>
          </div>
        </motion.div>

        {/* Workspace */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="mx-4 mt-6 shrink-0 rounded-xl border border-white/10 bg-white/[0.04] p-3"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-500">
            Workspace
          </p>

          <div className="mt-2 flex items-center gap-2">
            <motion.div
              animate={{ opacity: [1, 0.45, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="h-2 w-2 rounded-full bg-emerald-400"
            />
            <span className="text-sm font-medium text-slate-200">
              {isSuperAdmin ? "Super Admin Panel" : "Store Dashboard"}
            </span>
          </div>
        </motion.div>

        {/* Navigation */}
        <nav className="mt-8 flex-1 space-y-1 overflow-y-auto px-4">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500"
          >
            Main Menu
          </motion.p>

          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            className="space-y-1"
          >
            {menuItems.map((item) => (
              <motion.div key={item.name} variants={linkVariants}>
                <NavLink
                  to={item.path}
                  end={item.path === "/dashboard"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `group relative flex items-center gap-3 overflow-hidden rounded-xl px-3 py-3 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-950/30"
                        : "text-slate-400 hover:bg-white/[0.07] hover:text-white"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <motion.span
                        animate={{
                          scale: isActive ? 1.05 : 1,
                        }}
                        whileHover={{ scale: 1.15, rotate: 5 }}
                        transition={{ duration: 0.2 }}
                        className={
                          isActive
                            ? "text-white"
                            : "text-slate-400 group-hover:text-blue-300"
                        }
                      >
                        <Icon name={item.icon} />
                      </motion.span>

                      <span>{item.name}</span>

                      {isActive && (
                        <motion.span
                          layoutId="sidebar-active-indicator"
                          transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 30,
                          }}
                          className="ml-auto h-1.5 w-1.5 rounded-full bg-white"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </motion.div>
            ))}
          </motion.div>
        </nav>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.45 }}
          className="shrink-0 border-t border-white/10 p-5"
        >
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.2 }}
            className="rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 p-4"
          >
            <p className="text-xs font-semibold text-slate-200">
              StoreForge Platform
            </p>
            <p className="mt-1 text-[11px] text-slate-500">
              Manage your business with confidence.
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="text-[10px] text-slate-400">
                All systems operational
              </span>
            </div>
          </motion.div>
        </motion.div>
      </aside>
    </>
  );
}

export default Sidebar;
