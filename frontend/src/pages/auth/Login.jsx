import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../../context/AuthContext";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [touched, setTouched] = useState({
    email: false,
    password: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const emailError = !formData.email.trim()
    ? "Email address is required."
    : !emailRegex.test(formData.email.trim())
      ? "Please enter a valid email address."
      : "";

  const passwordError = !formData.password ? "Password is required." : "";

  const isFormValid = !emailError && !passwordError;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleBlur = (e) => {
    setTouched((prev) => ({
      ...prev,
      [e.target.name]: true,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setTouched({
      email: true,
      password: true,
    });

    setError("");

    if (!isFormValid) {
      return;
    }

    try {
      setLoading(true);

      await login(formData.email.trim(), formData.password);

      navigate("/dashboard");
    } catch (error) {
      setError(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const getInputClass = (field, fieldError) => {
    const hasError = touched[field] && fieldError;
    const isValid = touched[field] && !fieldError && formData[field];

    return `w-full rounded-xl border bg-white/[0.05] px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 placeholder:text-slate-600 focus:bg-white/[0.08] focus:ring-4 ${
      hasError
        ? "border-red-500/70 focus:border-red-500 focus:ring-red-500/10"
        : isValid
          ? "border-emerald-500/60 focus:border-emerald-500 focus:ring-emerald-500/10"
          : "border-white/10 focus:border-purple-500 focus:ring-purple-500/10"
    }`;
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080b18] px-4 py-10 sm:px-6">
      {/* Animated Background */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]"
      />

      <motion.div
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 35, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative grid w-full max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/40 lg:grid-cols-2"
      >
        {/* Left Branding Section */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-purple-700 via-indigo-700 to-blue-800 p-12 lg:flex">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 45,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute -right-20 top-20 h-72 w-72 rounded-full border border-white/10"
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 55,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute -right-10 top-32 h-52 w-52 rounded-full border border-white/10"
          />

          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/10 blur-2xl" />

          <Link
            to="/"
            className="relative text-3xl font-bold tracking-tight text-white"
          >
            Store<span className="text-purple-200">Forge</span>
            <span className="ml-2 text-xs font-medium text-purple-200">
              PLATFORM
            </span>
          </Link>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative my-12"
          >
            <motion.div
              variants={itemVariants}
              className="mb-6 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-white"
            >
              YOUR BUSINESS. YOUR CONTROL.
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="max-w-md text-5xl font-bold leading-tight text-white"
            >
              Build your store.
              <span className="block text-purple-200">Grow your business.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-md text-base leading-7 text-indigo-100"
            >
              Manage products, organize your team, and grow your online business
              with one powerful platform.
            </motion.p>

            <motion.div
              variants={containerVariants}
              className="mt-10 space-y-4"
            >
              {[
                "Powerful store management",
                "Smart team and role management",
                "Everything organized in one place",
              ].map((item) => (
                <motion.div
                  variants={itemVariants}
                  key={item}
                  className="flex items-center gap-3 text-sm text-white"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                    ✓
                  </span>
                  {item}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <p className="relative text-xs text-indigo-200">
            © {new Date().getFullYear()} StoreForge. All rights reserved.
          </p>
        </div>

        {/* Right Login Section */}
        <div className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-14">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="w-full max-w-md"
          >
            <motion.div variants={itemVariants}>
              <Link
                to="/"
                className="mb-12 inline-block text-2xl font-bold text-white lg:hidden"
              >
                Store<span className="text-purple-400">Forge</span>
              </Link>
            </motion.div>

            <motion.div variants={itemVariants} className="mb-9">
              <motion.div
                whileHover={{ rotate: 12, scale: 1.1 }}
                className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-500/10 text-2xl"
              >
                ✦
              </motion.div>

              <h2 className="text-3xl font-bold tracking-tight text-white">
                Welcome back
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Sign in to your account and continue managing your store.
              </p>
            </motion.div>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Email */}
              <motion.div variants={itemVariants}>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Email address
                </label>

                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className={getInputClass("email", emailError)}
                  />

                  {touched.email && formData.email && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className={`absolute right-4 top-1/2 -translate-y-1/2 font-bold ${
                        emailError ? "text-red-400" : "text-emerald-400"
                      }`}
                    >
                      {emailError ? "!" : "✓"}
                    </motion.span>
                  )}
                </div>

                <AnimatePresence mode="wait">
                  {touched.email && emailError && (
                    <motion.p
                      initial={{ opacity: 0, height: 0, y: -5 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -5 }}
                      className="mt-2 overflow-hidden text-xs text-red-400"
                    >
                      {emailError}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Password */}
              <motion.div variants={itemVariants}>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className={getInputClass("password", passwordError)}
                  />

                  <div className="absolute right-4 top-1/2 flex -translate-y-1/2 items-center gap-3">
                    {touched.password && formData.password && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="font-bold text-emerald-400"
                      >
                        ✓
                      </motion.span>
                    )}

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-xs font-semibold text-purple-400 transition hover:text-purple-300"
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {touched.password && passwordError && (
                    <motion.p
                      initial={{ opacity: 0, height: 0, y: -5 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -5 }}
                      className="mt-2 overflow-hidden text-xs text-red-400"
                    >
                      {passwordError}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* API Error */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                  >
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <motion.button
                variants={itemVariants}
                whileHover={!loading ? { y: -3, scale: 1.01 } : {}}
                whileTap={!loading ? { scale: 0.98 } : {}}
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-900/30 transition-shadow hover:shadow-purple-600/30 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 0.8,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white"
                    />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in to your account
                    <span>→</span>
                  </>
                )}
              </motion.button>
            </form>

            <motion.div
              variants={itemVariants}
              className="my-8 flex items-center gap-4"
            >
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-xs text-slate-500">NEW TO STOREFORGE?</span>
              <div className="h-px flex-1 bg-white/10" />
            </motion.div>

            <motion.div variants={itemVariants}>
              <Link
                to="/register"
                className="flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3.5 text-sm font-semibold text-slate-200 transition duration-300 hover:-translate-y-0.5 hover:border-purple-500/50 hover:bg-purple-500/10"
              >
                Create a new account
              </Link>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="mt-10 text-center text-xs text-slate-500"
            >
              By continuing, you agree to use StoreForge responsibly.
            </motion.p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default Login;
