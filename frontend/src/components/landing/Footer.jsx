import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 px-6 pt-16">
      <div className="mx-auto grid max-w-7xl gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <Link to="/" className="text-2xl font-bold">
            Store<span className="text-purple-500">Forge</span>
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">
            One powerful platform to build, manage, and grow different types of
            businesses.
          </p>
        </div>

        {/* Platform */}
        <div>
          <h3 className="mb-5 font-semibold">Platform</h3>

          <ul className="space-y-3 text-sm text-slate-400">
            <li>
              <a href="#features" className="hover:text-white">
                Features
              </a>
            </li>
            <li>
              <a href="#solutions" className="hover:text-white">
                Solutions
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-white">
                About Us
              </a>
            </li>
          </ul>
        </div>

        {/* Business */}
        <div>
          <h3 className="mb-5 font-semibold">Business</h3>

          <ul className="space-y-3 text-sm text-slate-400">
            <li>E-Commerce</li>
            <li>Restaurant Management</li>
            <li>Multi-Store Management</li>
          </ul>
        </div>

        {/* Account */}
        <div>
          <h3 className="mb-5 font-semibold">Account</h3>

          <ul className="space-y-3 text-sm text-slate-400">
            <li>
              <Link to="/login" className="hover:text-white">
                Login
              </Link>
            </li>

            <li>
              <Link to="/register" className="hover:text-white">
                Create Account
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 border-t border-white/10 py-6 text-sm text-slate-500 sm:flex-row">
        <p>© {new Date().getFullYear()} StoreForge. All rights reserved.</p>

        <p>Built for businesses. Designed for growth.</p>
      </div>
    </footer>
  );
}

export default Footer;
