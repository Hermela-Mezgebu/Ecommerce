import { useEffect, useState } from "react";
import { api } from "../api";
import { deleteProduct } from "../api/product";

import { PlusIcon, MinusIcon } from "@heroicons/react/24/solid";
import { Link } from "react-router-dom";

// ✅ converts normal text to fancy script like “𝓼𝓽𝓪𝓻𝓽”
const toFancyText = (text) => {
  const map = {
    a: "𝓪", b: "𝓫", c: "𝓬", d: "𝓭", e: "𝓮", f: "𝓯",
    g: "𝓰", h: "𝓱", i: "𝓲", j: "𝓳", k: "𝓴", l: "𝓵",
    m: "𝓶", n: "𝓷", o: "𝓸", p: "𝓹", q: "𝓺", r: "𝓻",
    s: "𝓼", t: "𝓽", u: "𝓾", v: "𝓿", w: "𝔀", x: "𝔁",
    y: "𝔂", z: "𝔃",
    A: "𝓐", B: "𝓑", C: "𝓒", D: "𝓓", E: "𝓔", F: "𝓕",
    G: "𝓖", H: "𝓗", I: "𝓘", J: "𝓙", K: "𝓚", L: "𝓛",
    M: "𝓜", N: "𝓝", O: "𝓞", P: "𝓟", Q: "𝓠", R: "𝓡",
    S: "𝓢", T: "𝓣", U: "𝓤", V: "𝓥", W: "𝓦", X: "𝓧",
    Y: "𝓨", Z: "𝓩",
  };

  return text
    .split("")
    .map((char) => map[char] || char)
    .join("");
};

export default function ProductList({
  cart,
  addToCart,
  increaseQty,
  decreaseQty,
}) {
  const [products, setProducts] = useState([]);

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);
      setProducts(products.filter((p) => p._id !== id));
      alert("✅ Product Deleted Successfully!");
    } catch (err) {
      console.log(err);
      alert("❌ Failed to delete product");
    }
  };

  useEffect(() => {
    api
      .get("/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  const getCartItem = (id) => cart.find((item) => item._id === id);

  return (
    <div className="bg-gray-50 min-h-screen py-14">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-center mb-10">
          Ethiopian Market Products 🇪🇹
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => {
            const cartItem = getCartItem(product._id);

            return (
              <div
                key={product._id}
                className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
              >
                <Link to={`/product/${product._id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-60 w-full object-cover hover:scale-105 transition"
                  />
                </Link>

                <div className="p-4 space-y-2">
                  {/* ✅ ONLY product name, fancy style */}
                  <h3 className="text-2xl font-extrabold text-gray-900">
                    {toFancyText(product.name)}
                  </h3>

                  <p className="text-green-700 font-bold text-xl">
                    {product.price} Birr
                  </p>

                  {!cartItem ? (
                    <button
                      onClick={() => addToCart(product)}
                      className="w-full flex justify-center mt-3"
                    >
                      <div className="h-12 w-12 rounded-full bg-green-600 flex items-center justify-center shadow-lg hover:bg-green-700 active:scale-95 transition">
                        <PlusIcon className="h-7 w-7 text-white" />
                      </div>
                    </button>
                  ) : (
                    <div className="flex items-center justify-center gap-6 mt-4">
                      <button
                        onClick={() => decreaseQty(product._id)}
                        className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center shadow hover:bg-gray-300 active:scale-95 transition"
                      >
                        <MinusIcon className="h-7 w-7 text-gray-800" />
                      </button>

                      <span className="text-xl font-bold">
                        {cartItem.cartQty}
                      </span>

                      <button
                        onClick={() => increaseQty(product._id)}
                        className="h-12 w-12 rounded-full bg-green-600 flex items-center justify-center shadow hover:bg-green-700 active:scale-95 transition"
                      >
                        <PlusIcon className="h-7 w-7 text-white" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
