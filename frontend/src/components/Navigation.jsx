import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Bars3Icon,
  ShoppingBagIcon,
  UserCircleIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

export default function Navigation({ cart }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-emerald-800 text-white sticky top-0 z-50">
      {/* MOBILE MENU */}
      {open && (
        <div className="lg:hidden bg-emerald-900 p-4">
          <div className="flex justify-between items-center mb-4">
            <span className="font-bold">Menu</span>
            <XMarkIcon
              className="h-6 w-6 cursor-pointer"
              onClick={() => setOpen(false)}
            />
          </div>

          <div className="flex justify-around text-sm">
            <Link to="/" onClick={() => setOpen(false)}>Home</Link>
            <Link to="/products" onClick={() => setOpen(false)}>Products</Link>
            <Link to="/cart" onClick={() => setOpen(false)}>Cart</Link>
            <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
          </div>
        </div>
      )}

      {/* NAVBAR */}
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* LEFT */}
        <div className="flex items-center gap-3">
          <Bars3Icon
            className="h-7 w-7 lg:hidden cursor-pointer"
            onClick={() => setOpen(true)}
          />
          <Link to="/" className="text-xl font-bold">
            🇪🇹 Ethiopian Market
          </Link>
        </div>

        {/* CENTER */}
        <div className="hidden lg:flex gap-8 font-medium">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/checkout">Checkout</Link>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">
          <Link
            to="/cart"
            className="relative bg-white text-emerald-800 p-2 rounded-full"
          >
            <ShoppingBagIcon className="h-6 w-6" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-xs rounded-full px-1">
              {cart.length}
            </span>
          </Link>

          <Link
            to="/login"
            className="bg-white text-emerald-800 p-2 rounded-full"
          >
            <UserCircleIcon className="h-6 w-6" />
          </Link>
        </div>
      </div>
    </header>
  );
}
