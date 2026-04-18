/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Tag,
  Wallet,
  MessageSquare,
  Truck,
  ChevronDown,
  LogOut,
  Settings,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../lib/utils";

const NavItem = ({
  icon: Icon,
  label,
  isActive,
  isOpen,
  hasSubmenu,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        "group flex items-center justify-between px-4 py-3 rounded-xl cursor-pointer transition-all duration-200",
        isActive && !hasSubmenu
          ? "bg-emerald-500/10 text-emerald-500"
          : isActive && hasSubmenu
          ? "bg-emerald-500 text-black shadow-lg shadow-emerald-500/10"
          : "text-gray-400 hover:bg-white/5 hover:text-white"
      )}
    >
      <div className="flex items-center gap-3 relative">
        {isActive && !hasSubmenu && (
          <motion.div
            layoutId="active-nav"
            className="absolute -left-4 w-1 h-8 bg-emerald-500 rounded-r-full"
          />
        )}

        <Icon
          size={20}
          className={cn(
            "transition-colors",
            isActive
              ? hasSubmenu
                ? "text-black"
                : "text-emerald-500"
              : "text-gray-400 group-hover:text-white"
          )}
        />

        <span className="text-sm font-medium">{label}</span>
      </div>

      {hasSubmenu && (
        <motion.div
          animate={{ rotate: isOpen ? 0 : -90 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown
            size={16}
            className={cn(
              isActive ? "text-black" : "text-gray-500 group-hover:text-white"
            )}
          />
        </motion.div>
      )}
    </div>
  );
};

export default function Sidebar({ activeTab = "dashboard", setActiveTab = () => {} }) {
  const [isProductsOpen, setIsProductsOpen] = useState(true);

  return (
    <aside className="w-64 h-screen bg-[#0E0F12] border-r border-white/5 flex flex-col p-6 fixed left-0 top-0 overflow-hidden">
      
      {/* Logo */}
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
          <span className="font-bold text-black text-xl">N</span>
        </div>
        <span className="font-bold text-white tracking-tight uppercase text-lg">
          Prime Store
        </span>
      </div>

      {/* Menu */}
      <div className="flex-1 space-y-1">
        <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold px-4 mb-4">
          Main Menu
        </p>

        <NavItem
          icon={LayoutDashboard}
          label="Dashboard"
          isActive={activeTab === "dashboard"}
          onClick={() => setActiveTab("dashboard")}
        />

        <NavItem
          icon={ShoppingBag}
          label="Orders"
          hasSubmenu
          isActive={activeTab === "orders"}
          onClick={() => setActiveTab("orders")}
        />

        <NavItem
          icon={Package}
          label="Product Stock"
          hasSubmenu
          isOpen={isProductsOpen}
          isActive={
            activeTab === "products" || activeTab === "addProduct"
          }
          onClick={() => setIsProductsOpen((prev) => !prev)}
        />

        <AnimatePresence>
          {isProductsOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="ml-5 mt-1 space-y-1 mb-2">
                
                <div
                  onClick={() => setActiveTab("products")}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2.5 rounded-lg cursor-pointer transition-all border-l-2",
                    activeTab === "products"
                      ? "border-emerald-500 bg-emerald-500/5 text-emerald-500"
                      : "border-white/5 text-gray-500 hover:text-white"
                  )}
                >
                  <span className="text-sm font-medium">My Products</span>
                </div>

                <div
                  onClick={() => setActiveTab("addProduct")}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2.5 rounded-lg cursor-pointer transition-all border-l-2",
                    activeTab === "addProduct"
                      ? "border-emerald-500 bg-emerald-500/5 text-emerald-500"
                      : "border-white/5 text-gray-500 hover:text-white"
                  )}
                >
                  <span className="text-sm font-medium">Add Product</span>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <NavItem icon={Tag} label="Promotions" hasSubmenu />

        <NavItem
          icon={Wallet}
          label="Finance"
          isActive={activeTab === "finance"}
          onClick={() => setActiveTab("finance")}
        />

        <NavItem
          icon={MessageSquare}
          label="Chat"
          isActive={activeTab === "chat"}
          onClick={() => setActiveTab("chat")}
        />

        <NavItem icon={Truck} label="Shipping" />
      </div>

      {/* Footer */}
      <div className="mt-auto pt-6 border-t border-white/5 space-y-4">
        
        <div className="flex items-center gap-3 px-2">
          <img
            src="https://i.pravatar.cc/150?u=yunus"
            alt="User"
            className="w-10 h-10 rounded-full object-cover grayscale brightness-125"
          />

          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white truncate">
              Yunus
            </p>
            <p className="text-xs text-gray-500 truncate">
              yunus11@gmail.com
            </p>
          </div>

          <ChevronDown size={14} className="text-gray-500" />
        </div>

        <div className="flex items-center gap-2 px-2">
          <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 text-xs font-medium">
            <Settings size={14} /> Settings
          </button>

          <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white">
            <LogOut size={16} />
          </button>
        </div>

      </div>
    </aside>
  );
}