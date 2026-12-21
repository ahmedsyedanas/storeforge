import React from "react";
import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="px-6 py-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-purple-500/30 bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 px-8 py-20 text-center">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />

        <div className="relative">
          <span className="text-sm font-semibold uppercase tracking-widest text-purple-200">
            Your Business Journey Starts Here
          </span>

          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold md:text-5xl">
            Ready to Build Something Amazing?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-7 text-blue-100">
            Bring your business online, simplify your operations, and explore
            what's possible with StoreForge.
          </p>

          <Link
            to="/register"
            className="mt-10 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-indigo-700 shadow-xl transition hover:-translate-y-1 hover:bg-slate-100"
          >
            Get Started Now →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CTA;
