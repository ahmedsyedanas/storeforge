import React from "react";
import { Link } from "react-router-dom";

function Solutions() {
  return (
    <section id="solutions" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-purple-400">
            Solutions
          </span>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            One Platform, Different Businesses
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-slate-400">
            Whether you're selling products or serving customers, StoreForge
            gives your business a place to grow.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* E-Commerce */}
          <div className="group rounded-3xl border border-white/10 bg-gradient-to-br from-purple-500/10 to-slate-900 p-8 transition hover:border-purple-500/50 md:p-10">
            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-500/20 text-4xl">
              🛍️
            </div>

            <h3 className="text-3xl font-bold">E-Commerce Stores</h3>

            <p className="mt-5 leading-7 text-slate-400">
              Launch your own online store, showcase products, manage inventory,
              and handle customer orders from one centralized dashboard.
            </p>

            <ul className="mt-8 space-y-3 text-slate-300">
              <li>✓ Custom online storefront</li>
              <li>✓ Product and inventory management</li>
              <li>✓ Order management</li>
              <li>✓ Store dashboard</li>
            </ul>

            <Link
              to="/register"
              className="mt-10 inline-flex items-center gap-2 font-semibold text-purple-400 transition group-hover:gap-4"
            >
              Create Your Store →
            </Link>
          </div>

          {/* Restaurant */}
          <div className="group rounded-3xl border border-white/10 bg-gradient-to-br from-blue-500/10 to-slate-900 p-8 transition hover:border-blue-500/50 md:p-10">
            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/20 text-4xl">
              🍽️
            </div>

            <h3 className="text-3xl font-bold">Restaurant Management</h3>

            <p className="mt-5 leading-7 text-slate-400">
              Bring your restaurant online with digital menus, online ordering,
              and centralized management for your daily restaurant operations.
            </p>

            <ul className="mt-8 space-y-3 text-slate-300">
              <li>✓ Digital restaurant presence</li>
              <li>✓ Menu management</li>
              <li>✓ Online order management</li>
              <li>✓ Restaurant dashboard</li>
            </ul>

            <span className="mt-10 inline-flex items-center gap-2 font-semibold text-blue-400">
              Coming in future development
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Solutions;
