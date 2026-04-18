/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import {
  Search,
  ChevronDown,
  Share,
  Bell,
  Star,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Plus,
} from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { cn } from "../lib/utils";
import EditProduct from "./EditProduct";

import noImage from "../assets/no-image.png";

export default function ProductStock({ onAddProduct }) {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  


  const API = axios.create({
    baseURL: "http://localhost:5000/api",
  });

  // 🔥 Fetch products
  useEffect(() => {
    API.get("/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  // 🔥 Delete product
  const handleDelete = async (id) => {
    try {
      await API.delete(`/products/${id}`);
      setProducts(products.filter((p) => p._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

   if (selectedProduct) {
    return (
      <EditProduct
        productId={selectedProduct}
        onCancel={() => setSelectedProduct(null)}
      />
    );
  }

  return (
    <div className="flex-1 min-h-screen bg-[#090A0C] p-8 text-white">
      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold tracking-tight">My Products</h1>
        <div className="flex items-center gap-4">
          <button className="w-10 h-10 flex items-center justify-center bg-[#15161A] rounded-xl text-gray-400 hover:text-white transition-colors">
            <Bell size={20} />
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/5 rounded-xl text-sm font-medium text-gray-400 hover:text-white transition-colors">
            <Share size={18} /> Export
          </button>
        </div>
      </header>

      {/* Toolbar */}
      <div className="bg-[#15161A] p-5 rounded-t-2xl border-x border-t border-white/5 flex items-center justify-between">
        <h2 className="text-sm font-bold text-gray-400 px-2 tracking-wide">
          Products
        </h2>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600"
              size={16}
            />
            <input
              type="text"
              placeholder="Search here"
              className="bg-white/[0.02] border border-white/5 rounded-lg pl-10 pr-4 py-2 text-sm outline-none w-64 text-gray-400"
            />
          </div>

          <button className="flex items-center gap-2 px-3 py-2 bg-white/[0.02] border border-white/5 rounded-lg text-xs font-medium text-gray-400">
            Adidas <ChevronDown size={14} className="text-gray-600" />
          </button>

          <button className="flex items-center gap-2 px-3 py-2 bg-white/[0.02] border border-white/5 rounded-lg text-xs font-medium text-gray-400">
            Active <ChevronDown size={14} className="text-gray-600" />
          </button>

          <button
            onClick={onAddProduct}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-black rounded-lg text-xs font-bold hover:bg-emerald-400 transition-colors shadow-lg shadow-emerald-500/10"
          >
            <Plus size={16} /> Add Product
          </button>
        </div>
      </div>

      <div className="bg-[#15161A] border-x border-b border-white/5 p-8 rounded-b-2xl mb-8">
        <div className="grid grid-cols-4 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 group hover:bg-white/[0.04] transition-all duration-300"
            >
              <div className="aspect-[4/3] bg-white/[0.03] rounded-xl overflow-hidden mb-6 relative flex items-center justify-center p-6">
                {product.image ? (
<img
  src={product.image || noImage}
  alt={product.name}
  className="w-full h-full object-contain"
  onError={(e) => {
    e.target.src = noImage;
  }}
/>
) : (
  <div className="text-gray-500 text-sm">No Image</div>
)}
              </div>

              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase font-bold text-emerald-500 tracking-wider">
                  {product.category}
                </span>

                <div className="flex items-center gap-1">
                  <Star
                    size={12}
                    className="fill-yellow-500 text-yellow-500"
                  />
                  <span className="text-xs font-bold text-gray-200">
                    {product.rating || 4.5}
                  </span>
                </div>
              </div>

              <h3 className="font-bold text-sm mb-6 text-gray-200">
                {product.name}
              </h3>

              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-white">
                  USD {product.price}
                </p>

                <div className="flex items-center gap-2">
                  <button className="p-2 border border-white/10 rounded-lg text-gray-500 hover:text-white"
                  onClick={() => {
    setSelectedProduct(product._id);
    setActiveTab("editProduct");
  }}
                  >
                    <Pencil size={14} />
                  </button>

                  <button
                    onClick={() => handleDelete(product._id)}
                    className="p-2 border border-white/10 rounded-lg text-gray-500 hover:text-red-500"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination (UI unchanged) */}
        <div className="mt-12 flex items-center justify-between">
          <span className="text-xs text-gray-500">
            Showing {products.length} products
          </span>

          <div className="flex items-center gap-2">
            <ChevronLeft />
            <ChevronRight />
          </div>
        </div>
      </div>
    </div>
  );
}