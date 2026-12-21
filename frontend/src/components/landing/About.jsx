import React from "react";

function About() {
  return (
    <section id="about" className="relative overflow-hidden px-6 py-24">
      <div className="absolute left-0 top-20 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
        {/* Left Content */}
        <div>
          <span className="text-sm font-semibold uppercase tracking-widest text-purple-400">
            About StoreForge
          </span>

          <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
            Empowering Businesses
            <span className="text-purple-400"> Through Technology.</span>
          </h2>

          <p className="mt-6 leading-8 text-slate-400">
            StoreForge is designed to bring business management into one
            connected platform. Our vision is to help entrepreneurs create,
            manage, and grow their businesses without dealing with multiple
            complicated systems.
          </p>

          <p className="mt-4 leading-8 text-slate-400">
            Whether you're running an online store or a restaurant, StoreForge
            aims to provide the tools and flexibility needed to build your
            digital presence.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4">
              <h3 className="text-2xl font-bold text-purple-400">One</h3>
              <p className="mt-1 text-sm text-slate-400">Connected Platform</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4">
              <h3 className="text-2xl font-bold text-blue-400">Multiple</h3>
              <p className="mt-1 text-sm text-slate-400">
                Business Possibilities
              </p>
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-purple-500/10 via-slate-900 to-blue-500/10 p-8 md:p-12">
          <div className="space-y-5">
            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/20 text-2xl">
                  🛍️
                </div>
                <div>
                  <h3 className="font-semibold">E-Commerce</h3>
                  <p className="text-sm text-slate-400">Products & Orders</p>
                </div>
              </div>
            </div>

            <div className="flex justify-center text-3xl text-purple-400">
              +
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20 text-2xl">
                  🍽️
                </div>
                <div>
                  <h3 className="font-semibold">Restaurant</h3>
                  <p className="text-sm text-slate-400">Menus & Orders</p>
                </div>
              </div>
            </div>

            <div className="flex justify-center text-3xl text-purple-400">
              ↓
            </div>

            <div className="rounded-2xl border border-purple-500/30 bg-purple-500/10 p-6 text-center">
              <h3 className="text-2xl font-bold">StoreForge</h3>
              <p className="mt-2 text-sm text-slate-300">
                One Unified Business Platform
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
