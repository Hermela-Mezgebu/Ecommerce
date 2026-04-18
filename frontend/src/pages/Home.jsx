import Hero from "../components/Hero";
import { useEffect, useState } from "react";
import axios from "axios";
import { Plus, ChevronDown, Minus } from "lucide-react";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
export default function Home() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  

  const categories = [
    { label: "All Categories", active: true },
    { label: "Price" },
    { label: "Review" },
    { label: "Color" },
    { label: "Offer" },
    { label: "Brands" },
  ];

  // ✅ Fetch products
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  // ✅ Add to cart
  const addToCart = (product) => {
    const exist = cart.find((item) => item._id === product._id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item._id === product._id
            ? { ...item, cartQty: item.cartQty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, cartQty: 1 }]);
    }
  };

  // ✅ Increase quantity
  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item._id === id
          ? { ...item, cartQty: item.cartQty + 1 }
          : item
      )
    );
  };

  // ✅ Decrease quantity
  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item._id === id
            ? { ...item, cartQty: item.cartQty - 1 }
            : item
        )
        .filter((item) => item.cartQty > 0)
    );
  };

  return (
    <>
      <Hero />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 pb-20">
        <div className="md:flex-row md:items-center justify-between mb-10 gap-6">
          <div>
            <h2 className="text-3xl font-black text-[#1A1A1A]">
              All Products
            </h2>
            <br />
            <div className="w-12 h-1 bg-[#FBC02D] rounded-full mt-2" />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
              {categories.map((cat, i) => (
                <button
                  key={i}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all border ${
                    cat.active
                      ? "bg-[#00473E] text-white border-[#00473E]"
                      : "bg-white text-gray-400 border-gray-100 hover:border-gray-300"
                  }`}
                >
                  {cat.label} {i > 0 && <ChevronDown size={14} />}
                </button>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-2 ml-4">
              <span className="text-xs text-gray-400 font-bold uppercase">
                Sort by
              </span>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-100 rounded-lg text-xs font-bold">
                Latest <ChevronDown size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* ✅ PRODUCT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product, i) => {
            const cartItem = cart.find(
              (item) => item._id === product._id
            );

            return (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-xl shadow-sm p-4 relative hover:shadow-md transition"
              >
                <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs px-2 py-1 rounded">
                  20% OFF
                </span>

                <div className="h-40 flex items-center justify-center mb-4">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full object-contain"
                    />
                  ) : (
                    <div className="text-gray-300 text-sm">
                      No Image
                    </div>
                  )}
                </div>

                <h3 className="text-sm font-semibold mb-1">
                  {product.name}
                </h3>

                <p className="text-green-600 font-bold mb-2">
                  ${product.price}
                </p>

                <div className="text-xs text-gray-500 mb-3">
                  ⭐ {product.rating || 4.5}
                </div>

                {/* ✅ CART BUTTON */}
                {!cartItem ? (
                  <button
                    onClick={() => addToCart(product)}
                    className="w-full flex justify-center mt-3"
                  >
                    <div className="h-12 w-12 rounded-full bg-green-600 flex items-center justify-center shadow-lg hover:bg-green-700 active:scale-95 transition">
                      <Plus className="h-7 w-7 text-white" />
                    </div>
                  </button>
                ) : (
                  <div className="flex items-center justify-center gap-6 mt-4">
                    <button
                      onClick={() => decreaseQty(product._id)}
                      className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center shadow hover:bg-gray-300 active:scale-95 transition"
                    >
                      <Minus className="h-7 w-7 text-gray-800" />
                    </button>

                    <span className="text-xl font-bold">
                      {cartItem.cartQty}
                    </span>

                    <button
                      onClick={() => increaseQty(product._id)}
                      className="h-12 w-12 rounded-full bg-green-600 flex items-center justify-center shadow hover:bg-green-700 active:scale-95 transition"
                    >
                      <Plus className="h-7 w-7 text-white" />
                    </button>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      <Footer />
    </>
  );
}