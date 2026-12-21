import React from "react";

const steps = [
  {
    number: "01",
    icon: "👤",
    title: "Create Your Account",
    description:
      "Sign up on StoreForge and get access to your business management platform.",
  },
  {
    number: "02",
    icon: "🏪",
    title: "Set Up Your Business",
    description:
      "Create your store or restaurant profile and customize your business presence.",
  },
  {
    number: "03",
    icon: "⚙️",
    title: "Manage Everything",
    description:
      "Organize products, menus, inventory, customers, and orders from one dashboard.",
  },
  {
    number: "04",
    icon: "🚀",
    title: "Grow Your Business",
    description:
      "Build your online presence and create better experiences for your customers.",
  },
];

function HowItWorks() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-purple-400">
            How It Works
          </span>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Get Started in Four Simple Steps
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
            From creating your account to managing your business, everything
            starts with a few simple steps.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:-translate-y-2 hover:border-purple-500/50"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/10 text-3xl">
                  {step.icon}
                </div>

                <span className="text-3xl font-bold text-slate-700">
                  {step.number}
                </span>
              </div>

              <h3 className="mb-4 text-xl font-semibold">{step.title}</h3>

              <p className="leading-7 text-slate-400">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
