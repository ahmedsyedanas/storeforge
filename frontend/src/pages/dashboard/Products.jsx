import React from "react";

function Products() {
  const products = [
    {
      id: 1,
      name: "Premium T-Shirt",
      category: "Clothing",
      price: 29.99,
      stock: 25,
    },
    {
      id: 2,
      name: "Classic Hoodie",
      category: "Clothing",
      price: 49.99,
      stock: 12,
    },
    {
      id: 3,
      name: "Wireless Headphones",
      category: "Electronics",
      price: 79.99,
      stock: 8,
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Products</h1>
          <p className="mt-2 text-slate-500">Manage your store products.</p>
        </div>

        <button className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700">
          + Add Product
        </button>
      </div>

      <div className="mt-8 overflow-hidden rounded-xl bg-white shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-sm text-slate-500">
            <tr>
              <th className="p-5">Product</th>
              <th className="p-5">Category</th>
              <th className="p-5">Price</th>
              <th className="p-5">Stock</th>
              <th className="p-5">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t border-slate-100">
                <td className="p-5 font-semibold text-slate-800">
                  {product.name}
                </td>

                <td className="p-5 text-slate-600">{product.category}</td>

                <td className="p-5 text-slate-600">
                  €{product.price.toFixed(2)}
                </td>

                <td className="p-5 text-slate-600">{product.stock}</td>

                <td className="p-5">
                  <button className="mr-3 font-medium text-blue-600">
                    Edit
                  </button>

                  <button className="font-medium text-red-600">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Products;
