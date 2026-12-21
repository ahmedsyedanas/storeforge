import React from "react";

function Dashboard() {
  return (
    <>
      <h2 className="text-3xl font-bold text-slate-900">Dashboard</h2>

      <p className="mt-2 text-slate-500">Welcome back to your store!</p>

      <div className="mt-8 grid grid-cols-3 gap-6">
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-slate-500">Total Products</p>
          <h3 className="mt-2 text-3xl font-bold">0</h3>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-slate-500">Total Orders</p>
          <h3 className="mt-2 text-3xl font-bold">0</h3>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-slate-500">Total Revenue</p>
          <h3 className="mt-2 text-3xl font-bold">€0</h3>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
