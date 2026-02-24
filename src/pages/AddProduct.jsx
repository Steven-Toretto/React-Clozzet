import React from "react";

export default function AddProduct() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold text-center mb-6">Add New Product</h2>

        <form className="space-y-4">
          {/* Product Name */}
          <input
            type="text"
            placeholder="Product Name"
            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:outline-none"
          />

          {/* Price */}
          <input
            type="text"
            placeholder="Price"
            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:outline-none"
          />

          {/* Category Dropdown */}
          <select
            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:outline-none"
          >
            <option value="">Select Category</option>
            <option value="clothing">Clothing</option>
            <option value="electronics">Electronics</option>
            <option value="home">Home</option>
            <option value="beauty">Beauty</option>
          </select>

          {/* Upload Product Image */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Upload Product Image
            </label>
            <input
              type="file"
              className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4
                         file:rounded-md file:border-0
                         file:text-sm file:font-semibold
                         file:bg-green-600 file:text-white
                         hover:file:bg-green-700"
            />
          </div>

          {/* Detailed Product Description */}
          <textarea
            placeholder="Detailed Product Description"
            rows="4"
            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:outline-none"
          ></textarea>

          {/* Add Product Button */}
          <button
            type="button"
            className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition"
          >
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
}
