import React from "react";

function Storefront() {
  const products = [
    { id: 1, name: "Premium T-Shirt", price: "€29.99" },
    { id: 2, name: "Classic Hoodie", price: "€49.99" },
    { id: 3, name: "Casual Sneakers", price: "€79.99" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="flex items-center justify-between bg-white px-8 py-5 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">My Store</h1>

        <button className="rounded-lg bg-slate-900 px-5 py-2 text-white">
          Cart (0)
        </button>
      </header>

      {/* Hero Section */}
      <section className="bg-slate-900 px-8 py-20 text-center text-white">
        <h2 className="text-4xl font-bold">Welcome to My Store</h2>

        <p className="mt-4 text-slate-300">Discover our latest collection.</p>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-6xl px-8 py-12">
        <h2 className="mb-8 text-3xl font-bold text-slate-900">Our Products</h2>

        <div className="grid grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="rounded-xl bg-white p-6 shadow-sm">
              <div className="flex h-48 items-center justify-center rounded-lg bg-slate-100">
                <span className="text-slate-400">Product Image</span>
              </div>

              <h3 className="mt-5 text-lg font-semibold">{product.name}</h3>

              <p className="mt-2 font-bold text-blue-600">{product.price}</p>

              <button className="mt-4 w-full rounded-lg bg-slate-900 py-3 text-white hover:bg-slate-700">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Storefront;
