import React, { useEffect, useState } from "react";
import axios from "axios";
import { Bell } from "lucide-react";

export default function EditProduct({ productId, onCancel }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    brand: "",
    price: "",
    countInStock: "",
    image: "",
  });

  const API = axios.create({
    baseURL: "http://localhost:5000/api",
  });

  // 🔥 Fetch product by ID
  useEffect(() => {
    if (!productId) return;

    API.get(`/products/${productId}`)
      .then((res) => {
        setFormData({
          name: res.data.name,
          description: res.data.description,
          category: res.data.category,
          brand: res.data.brand,
          price: res.data.price,
          countInStock: res.data.countInStock,
          image: res.data.image,
        });
      })
      .catch((err) => console.log(err));
  }, [productId]);

  // 🔥 Handle input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 🔥 Update product
  const handleUpdate = async () => {
    try {
      await API.put(`/products/${productId}`, {
        ...formData,
        price: Number(formData.price),
        countInStock: Number(formData.countInStock),
      });

      alert("Product updated successfully!");
    } catch (err) {
      console.log(err);
      alert("Update failed");
    }
  };

  return (
    <div className="flex-1 min-h-screen bg-[#090A0C] p-8 text-white">
      
      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Edit Product</h1>
          <p className="text-xs text-gray-500">
            Update your product information
          </p>
        </div>

        <button className="w-10 h-10 bg-[#15161A] rounded-xl flex items-center justify-center">
          <Bell size={20} />
        </button>
      </header>

      {/* Form */}
      <div className="grid grid-cols-2 gap-6">

        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Product Name"
          className="bg-[#15161A] p-3 rounded-xl"
        />

        <input
          name="brand"
          value={formData.brand}
          onChange={handleChange}
          placeholder="Brand"
          className="bg-[#15161A] p-3 rounded-xl"
        />

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description"
          className="bg-[#15161A] p-3 rounded-xl col-span-2"
        />

        <input
          name="category"
          value={formData.category}
          onChange={handleChange}
          placeholder="Category"
          className="bg-[#15161A] p-3 rounded-xl"
        />

        <input
          name="price"
          value={formData.price}
          onChange={handleChange}
          type="number"
          placeholder="Price"
          className="bg-[#15161A] p-3 rounded-xl"
        />

        <input
          name="countInStock"
          value={formData.countInStock}
          onChange={handleChange}
          type="number"
          placeholder="Stock"
          className="bg-[#15161A] p-3 rounded-xl"
        />

        <input
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="Image URL"
          className="bg-[#15161A] p-3 rounded-xl col-span-2"
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-4 mt-8">
        <button
          onClick={onCancel}
          className="flex-1 py-3 bg-gray-700 rounded-xl"
        >
          Cancel
        </button>

        <button
          onClick={handleUpdate}
          className="flex-1 py-3 bg-emerald-500 text-black rounded-xl"
        >
          Update Product
        </button>
      </div>
    </div>
  );
}