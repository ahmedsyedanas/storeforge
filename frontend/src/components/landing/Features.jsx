import React from "react";

const features = [
  {
    icon: "🛍️",
    title: "E-Commerce Management",
    description:
      "Create your own online store, manage products, control inventory, and handle customer orders from one dashboard.",
  },
  {
    icon: "🍽️",
    title: "Restaurant Management",
    description:
      "Build your digital restaurant presence, manage menus, receive orders, and simplify daily operations.",
  },
  {
    icon: "📦",
    title: "Order Management",
    description:
      "Manage incoming orders, track order status, and keep your business operations organized.",
  },
  {
    icon: "🏪",
    title: "Multi-Store Management",
    description:
      "Manage multiple business stores through one account with centralized control.",
  },
  {
    icon: "📊",
    title: "Business Dashboard",
    description:
      "Get a centralized overview of your products, orders, customers, and business activities.",
  },
  {
    icon: "👥",
    title: "Customer Management",
    description:
      "Keep customer information organized and build better relationships with your customers.",
  },
];

function Features() {
  return (
    <section id="features" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-purple-400">
            Powerful Features
          </span>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Everything Your Business Needs
          </h2>

          <p className="mt-5 leading-7 text-slate-400">
            One platform designed to simplify how you build, manage, and grow
            your business.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition duration-300 hover:-translate-y-2 hover:border-purple-500/50 hover:bg-purple-500/[0.05]"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 text-3xl">
                {feature.icon}
              </div>

              <h3 className="mb-4 text-xl font-semibold text-white">
                {feature.title}
              </h3>

              <p className="leading-7 text-slate-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
