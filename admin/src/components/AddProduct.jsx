import React, { useState } from "react";
import {
  Bell,
  Info,
  DollarSign,
} from "lucide-react";
import axios from "axios";

export default function AddProduct({ onCancel }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "Originals",
    brand: "Adidas",
    price: "",
    stock: "",
    sku: "",
    image: null, // ✅ FIX: must be null, not ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      const data = new FormData();

      data.append("name", formData.name);
      data.append("description", formData.description);
      data.append("category", formData.category);
      data.append("brand", formData.brand);
      data.append("price", formData.price);
      data.append("countInStock", formData.stock);

      // ✅ only append if file exists
      if (formData.image) {
        data.append("image", formData.image);
      }

      const res = await axios.post(
        "http://localhost:5000/api/products",
        data
      );

      console.log("SUCCESS:", res.data);
      alert("Product added successfully!");

    } catch (error) {
      console.log("ERROR:", error.response?.data || error.message);
      alert("Error adding product");
    }
  };

  return (
    <div className="flex-1 min-h-screen bg-[#090A0C] p-8 text-white">
      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1">
            Add New Product
          </h1>
          <p className="text-xs text-gray-500">
            Create a new product listing
          </p>
        </div>

        <button className="w-10 h-10 flex items-center justify-center bg-[#15161A] rounded-xl text-gray-400 border border-white/5">
          <Bell size={20} />
        </button>
      </header>

      <div className="grid grid-cols-12 gap-8">
        {/* LEFT */}
        <div className="col-span-8 space-y-6">

          {/* GENERAL */}
          <div className="bg-[#15161A] p-8 rounded-3xl border border-white/5">
            <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Info size={20} className="text-emerald-500" />
              General Information
            </h2>

            <div className="space-y-6">
              <input
                name="name"
                onChange={handleChange}
                placeholder="Product Name"
                className="w-full bg-white/[0.02] border border-white/5 rounded-xl px-4 py-3"
              />

              <textarea
                name="description"
                onChange={handleChange}
                placeholder="Description"
                className="w-full bg-white/[0.02] border border-white/5 rounded-xl px-4 py-3"
              />

              <div className="grid grid-cols-2 gap-6">
                <select
                  name="category"
                  onChange={handleChange}
                  className="bg-white/[0.02] border border-white/5 rounded-xl px-4 py-3"
                >
                  <option>Originals</option>
                  <option>Running</option>
                </select>

                <select
                  name="brand"
                  onChange={handleChange}
                  className="bg-blue-900 text-white border border-white/5 rounded-xl px-4 py-3"
                >
                  <option>Meat</option>
                  <option>Vegetable</option>
                  <option>Fruit</option>
                  <option>Oil</option>
                  <option>Flour</option>
                </select>
              </div>
            </div>
          </div>

          {/* PRICING */}
          <div className="bg-[#15161A] p-8 rounded-3xl border border-white/5">
            <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
              <DollarSign size={20} className="text-emerald-500" />
              Pricing & Inventory
            </h2>

            <div className="grid grid-cols-3 gap-6">
              <input
                name="price"
                type="number"
                onChange={handleChange}
                placeholder="Price"
                className="bg-white/[0.02] border border-white/5 rounded-xl px-4 py-3"
              />

              <input
                name="stock"
                type="number"
                onChange={handleChange}
                placeholder="Stock"
                className="bg-white/[0.02] border border-white/5 rounded-xl px-4 py-3"
              />

              <input
                name="sku"
                onChange={handleChange}
                placeholder="SKU"
                className="bg-white/[0.02] border border-white/5 rounded-xl px-4 py-3"
              />
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="col-span-4 space-y-6">

          <div className="bg-[#15161A] p-8 rounded-3xl border border-white/5">
            <h2 className="text-lg font-bold mb-6">
              Product Media
            </h2>

            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  image: e.target.files[0],
                })
              }
              className="w-full bg-white/[0.02] border border-white/5 rounded-xl px-4 py-3"
            />
          </div>

          <div className="flex gap-4">
            <button
              onClick={onCancel}
              className="flex-1 py-4 bg-white/5 text-gray-400 rounded-2xl"
            >
              Cancel
            </button>

            <button
              onClick={handleSubmit}
              className="flex-1 py-4 bg-emerald-500 text-black rounded-2xl"
            >
              Save Product
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}