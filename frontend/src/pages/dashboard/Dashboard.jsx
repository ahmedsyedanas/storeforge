import React from "react";
import { useAuth } from "../../context/AuthContext";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut",
    },
  },
};

function Dashboard() {
  const { user } = useAuth();

  const stats = [
    {
      title: "Total Products",
      value: "0",
      change: "Products in your store",
      icon: "📦",
      iconBg: "bg-blue-50",
    },
    {
      title: "Total Orders",
      value: "0",
      change: "Orders received",
      icon: "🛍️",
      iconBg: "bg-violet-50",
    },
    {
      title: "Total Revenue",
      value: "€0.00",
      change: "Total store revenue",
      icon: "💶",
      iconBg: "bg-emerald-50",
    },
  ];

  return (
    <motion.div
      className="w-full min-w-0 space-y-6 sm:space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Welcome Section */}
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 p-5 shadow-lg sm:p-8"
      >
        <div className="relative z-10 max-w-2xl">
          <motion.p
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-xs font-medium tracking-wider text-indigo-300 sm:text-sm"
          >
            YOUR WORKSPACE
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-3 break-words text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Welcome back{user?.name ? `, ${user.name}` : ""}!
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-3 text-sm leading-6 text-slate-300"
          >
            Here's an overview of your workspace. Manage your business
            operations and keep everything running smoothly.
          </motion.p>
        </div>

        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full bg-indigo-500/30 blur-3xl sm:h-72 sm:w-72"
        />

        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.35, 0.15],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -bottom-28 right-10 h-48 w-48 rounded-full bg-blue-500/30 blur-3xl sm:right-40 sm:h-64 sm:w-64"
        />

        <motion.div
          initial={{ opacity: 0, rotate: -30, scale: 0.5 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          whileHover={{ rotate: 15, scale: 1.1 }}
          className="absolute right-5 top-5 hidden h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-3xl backdrop-blur-md sm:flex sm:right-8 sm:top-8"
        >
          ✨
        </motion.div>
      </motion.div>

      {/* Section Heading */}
      <motion.div variants={itemVariants}>
        <h3 className="text-lg font-bold text-slate-800">Business Overview</h3>
        <p className="mt-1 text-sm text-slate-500">
          A quick summary of your store performance.
        </p>
      </motion.div>

      {/* Statistics */}
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3"
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.title}
            variants={itemVariants}
            whileHover={{
              y: -7,
              scale: 1.02,
              transition: { duration: 0.2 },
            }}
            whileTap={{ scale: 0.98 }}
            className="group min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-xl sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <motion.h3
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="mt-3 break-words text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
                >
                  {stat.value}
                </motion.h3>
              </div>

              <motion.div
                whileHover={{ rotate: 12, scale: 1.12 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${stat.iconBg} text-xl sm:h-12 sm:w-12`}
              >
                {stat.icon}
              </motion.div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-xs font-medium text-slate-400">
                {stat.change}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Information */}
      <motion.div
        variants={containerVariants}
        className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2 sm:gap-5"
      >
        {/* Workspace Status */}
        <motion.div
          variants={itemVariants}
          whileHover={{
            y: -4,
            transition: { duration: 0.2 },
          }}
          className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-lg sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-slate-800">Workspace Status</h3>
              <p className="mt-1 text-sm text-slate-500">
                Your workspace is ready.
              </p>
            </div>

            <motion.span
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700"
            >
              Active
            </motion.span>
          </div>

          <div className="mt-6 flex min-w-0 items-center gap-3 rounded-xl bg-slate-50 p-3 sm:p-4">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600"
            >
              ✓
            </motion.div>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-800">
                System Operational
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Your dashboard is running normally.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Account Information */}
        <motion.div
          variants={itemVariants}
          whileHover={{
            y: -4,
            transition: { duration: 0.2 },
          }}
          className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-lg sm:p-6"
        >
          <h3 className="font-bold text-slate-800">Account Information</h3>

          <p className="mt-1 text-sm text-slate-500">
            Your current account details.
          </p>

          <div className="mt-6 space-y-4">
            <div className="flex min-w-0 items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <span className="shrink-0 text-sm text-slate-500">Name</span>
              <span className="min-w-0 truncate text-right text-sm font-semibold text-slate-800">
                {user?.name || "User"}
              </span>
            </div>

            <div className="flex min-w-0 items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <span className="shrink-0 text-sm text-slate-500">Email</span>
              <span className="min-w-0 truncate text-right text-sm font-semibold text-slate-800">
                {user?.email || "Not available"}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="shrink-0 text-sm text-slate-500">
                Account Role
              </span>
              <span className="max-w-[60%] truncate rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold capitalize text-indigo-700">
                {user?.role || "User"}
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default Dashboard;
