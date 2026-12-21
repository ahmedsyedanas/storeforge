import React from "react";

function Products() {
  const products = [
    {
      id: 1,
      name: "Premium T-Shirt",
      category: "Clothing",
      price: 29.99,
      stock: 25,
      status: "In Stock",
      initials: "PT",
      color: "bg-blue-100 text-blue-700",
    },
    {
      id: 2,
      name: "Classic Hoodie",
      category: "Clothing",
      price: 49.99,
      stock: 12,
      status: "In Stock",
      initials: "CH",
      color: "bg-violet-100 text-violet-700",
    },
    {
      id: 3,
      name: "Wireless Headphones",
      category: "Electronics",
      price: 79.99,
      stock: 8,
      status: "Low Stock",
      initials: "WH",
      color: "bg-emerald-100 text-emerald-700",
    },
  ];

  const totalValue = products.reduce(
    (total, product) => total + product.price * product.stock,
    0,
  );

  return (
    <div className="space-y-7">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Products
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage and monitor your store inventory.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:-translate-y-0.5 hover:shadow-lg"
        >
          <span className="text-lg leading-none">+</span>
          Add Product
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total Products</p>
          <div className="mt-3 flex items-center justify-between">
            <h3 className="text-3xl font-bold text-slate-900">
              {products.length}
            </h3>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl">
              📦
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-400">
            Products in your catalog
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Low Stock Items</p>
          <div className="mt-3 flex items-center justify-between">
            <h3 className="text-3xl font-bold text-slate-900">
              {products.filter((product) => product.stock < 10).length}
            </h3>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-xl">
              ⚠️
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-400">
            Products needing attention
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Inventory Value</p>
          <div className="mt-3 flex items-center justify-between">
            <h3 className="text-3xl font-bold text-slate-900">
              €{totalValue.toFixed(2)}
            </h3>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-xl">
              💶
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-400">
            Based on current sample stock
          </p>
        </div>
      </div>

      {/* Products Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-bold text-slate-800">All Products</h3>
            <p className="mt-1 text-xs text-slate-500">
              Your current product catalog
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
            <span className="text-slate-400">⌕</span>
            <input
              type="text"
              placeholder="Search products..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400 sm:w-48"
              disabled
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead>
              <tr className="bg-slate-50/80 text-xs uppercase tracking-wider text-slate-400">
                <th className="px-6 py-4 font-semibold">Product</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">Price</th>
                <th className="px-6 py-4 font-semibold">Stock</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {products.map((product) => (
                <tr
                  key={product.id}
                  className="transition hover:bg-slate-50/70"
                >
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl text-sm font-bold ${product.color}`}
                      >
                        {product.initials}
                      </div>
                      <span className="text-sm font-semibold text-slate-800">
                        {product.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-5">
                    <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                      {product.category}
                    </span>
                  </td>

                  <td className="px-6 py-5 text-sm font-semibold text-slate-700">
                    €{product.price.toFixed(2)}
                  </td>

                  <td className="px-6 py-5 text-sm text-slate-600">
                    {product.stock} units
                  </td>

                  <td className="px-6 py-5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                        product.status === "Low Stock"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-emerald-50 text-emerald-700"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          product.status === "Low Stock"
                            ? "bg-amber-500"
                            : "bg-emerald-500"
                        }`}
                      />
                      {product.status}
                    </span>
                  </td>

                  <td className="px-6 py-5 text-right">
                    <button
                      type="button"
                      disabled
                      className="mr-3 text-sm font-semibold text-blue-600 opacity-60"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      disabled
                      className="text-sm font-semibold text-rose-500 opacity-60"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
          <p className="text-xs text-slate-400">
            Showing {products.length} sample products
          </p>
          <span className="text-xs font-medium text-slate-400">
            Inventory Preview
          </span>
        </div>
      </div>
    </div>
  );
}

export default Products;
