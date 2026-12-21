import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-6 pb-24 pt-32">
      {/* Background Effects */}
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]" />
      <div className="absolute -right-40 top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
          <span className="h-2 w-2 rounded-full bg-purple-400" />
          One Platform. Multiple Possibilities.
        </div>

        {/* Heading */}
        <h1 className="mx-auto max-w-5xl text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">
          Build Your Business.
          <br />
          <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Grow Without Limits.
          </span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-400">
          Everything you need to create, manage, and grow your online business.
          From e-commerce stores to restaurant management, bring your business
          to one powerful platform.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/register"
            className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-500 px-8 py-4 font-semibold shadow-xl shadow-purple-500/20 transition hover:scale-105"
          >
            Start Building Now →
          </Link>

          <a
            href="#features"
            className="rounded-xl border border-slate-700 px-8 py-4 font-semibold text-slate-300 transition hover:border-purple-500 hover:text-white"
          >
            Explore Platform
          </a>
        </div>

        {/* Trust Text */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-slate-500">
          <span>✓ Multiple Business Types</span>
          <span>✓ Centralized Management</span>
          <span>✓ One Powerful Platform</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
