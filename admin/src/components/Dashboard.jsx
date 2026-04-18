/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Bell,
  Share2,
  MoreHorizontal,
  ArrowUpRight,
  Filter,
  Eye,
  Package,
  ChevronDown,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import axios from "axios";
import { cn } from "../lib/utils";

export default function Dashboard() {
  const [orders, setOrders] = useState([]);

  const API = axios.create({
    baseURL: "http://localhost:5000/api",
  });

  // ✅ FETCH ORDERS
  useEffect(() => {
    API.get("/orders")
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err));
  }, []);

  // ✅ CALCULATE STATS
  const totalOrders = orders.length;

  const totalRevenue = orders.reduce(
    (acc, order) => acc + order.totalPrice,
    0
  );

  const pendingOrders = orders.filter(
    (o) => o.status === "Pending"
  ).length;

  const deliveredOrders = orders.filter(
    (o) => o.status === "Delivered"
  ).length;

  const stats = [
    { label: "Total Orders", value: totalOrders, change: "+12%" },
    { label: "Revenue", value: `Birr ${totalRevenue}`, change: "+18%" },
    { label: "Pending", value: pendingOrders, change: "+5%" },
    { label: "Delivered", value: deliveredOrders, change: "+8%" },
  ];

  // ✅ CHART DATA (FROM ORDERS)
  const chartData = orders.slice(0, 7).map((order, i) => ({
    name: `#${i + 1}`,
    orders: order.items.length,
    revenue: order.totalPrice,
  }));

  return (
    <div className="flex-1 min-h-screen bg-[#090A0C] p-8 text-white">
      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              size={18}
            />
            <input
              type="text"
              placeholder="Search here"
              className="bg-[#15161A] border-none rounded-xl pl-10 pr-4 py-2.5 w-80 text-sm focus:ring-1 focus:ring-emerald-500 outline-none"
            />
          </div>

          <button className="w-10 h-10 flex items-center justify-center bg-[#15161A] rounded-xl text-gray-400 hover:text-white">
            <Bell size={20} />
          </button>

          <button className="flex items-center gap-2 px-4 py-2.5 bg-[#15161A] rounded-xl text-sm font-medium text-gray-400 hover:text-white">
            <Share2 size={18} /> Share
          </button>
        </div>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-[#15161A] p-6 rounded-2xl border border-white/5"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-500">
                {stat.label}
              </span>
              <MoreHorizontal size={18} />
            </div>

            <div className="flex justify-between items-end">
              <div>
                <h3 className="text-2xl font-bold">{stat.value}</h3>
                <p className="text-xs text-gray-600">
                  Than last week
                </p>
              </div>

              <div className="flex items-center gap-1 text-[10px] bg-emerald-500/10 text-emerald-500 px-2 py-1 rounded-full font-bold">
                <ArrowUpRight size={10} /> {stat.change}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Chart */}
      <div className="grid grid-cols-12 gap-6 mb-8">
        <div className="col-span-8 bg-[#15161A] p-8 rounded-2xl border border-white/5">
          <h2 className="text-lg font-bold mb-6">
            Sales Performance
          </h2>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid
                  vertical={false}
                  stroke="#ffffff05"
                />
                <XAxis dataKey="name" stroke="#aaa" />
                <YAxis stroke="#aaa" />
                <Tooltip />
                <Bar dataKey="orders" fill="#EAB308" />
                <Bar dataKey="revenue" fill="#10B981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tracking */}
        <div className="col-span-4 bg-[#15161A] p-8 rounded-2xl border border-white/5">
          <h2 className="text-lg font-bold mb-6">
            Tracking List
          </h2>

          {orders.slice(0, 4).map((order) => (
            <div
              key={order._id}
              className="p-4 border border-white/5 rounded-xl mb-3"
            >
              <p className="text-xs text-gray-400">
                Order ID
              </p>
              <p className="font-mono text-sm">
                {order._id}
              </p>

              <p className="text-xs mt-2 text-gray-500">
                Status: {order.status}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-[#15161A] p-8 rounded-2xl border border-white/5">
        <h2 className="text-lg font-bold mb-6">
          Recent Orders
        </h2>

        <table className="w-full text-left text-xs">
          <thead>
            <tr className="text-gray-500 border-b border-white/5">
              <th className="pb-3">Order ID</th>
              <th>Customer</th>
              <th>Status</th>
              <th>Total</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order._id} className="border-b border-white/5">
                <td className="py-4 font-mono">
                  {order._id.slice(0, 8)}
                </td>

                <td>{order.userEmail}</td>

                <td>
                  <span
                    className={cn(
                      "px-2 py-1 rounded text-[10px] font-bold",
                      order.status === "Delivered"
                        ? "bg-emerald-500/10 text-emerald-500"
                        : order.status === "Pending"
                        ? "bg-yellow-500/10 text-yellow-500"
                        : "bg-blue-500/10 text-blue-500"
                    )}
                  >
                    {order.status}
                  </span>
                </td>

                <td>{order.totalPrice} Birr</td>

                <td>
                  <button className="p-2 bg-white/5 rounded-lg">
                    <Eye size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}