import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import ProductList from "./components/ProductList";
import CartPage from "./pages/CartPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProductDetails from "./pages/ProductDetails";
import CheckoutPage from "./pages/CheckoutPage";
import SuccessPage from "./pages/SuccessPage";


export default function App() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((p) => p._id === product._id);
      if (existing) {
        return prev.map((p) =>
          p._id === product._id
            ? { ...p, cartQty: p.cartQty + 1 }
            : p
        );
      }
      return [...prev, { ...product, cartQty: 1 }];
    });
  };

  // ✅ MISSING FUNCTIONS (FIX)
  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item._id === id
          ? { ...item, cartQty: item.cartQty + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item._id === id
            ? { ...item, cartQty: item.cartQty - 1 }
            : item
        )
        .filter((item) => item.cartQty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item._id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };
  // ✅ END FIX

  return (
    <>
      <Navigation cart={cart} user={user} />

      <Routes>
        <Route path="/" element={<Hero />} />

        <Route
          path="/products"
          element={
            <ProductList
              cart={cart}
              addToCart={addToCart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
            />
          }
        />

        <Route
          path="/cart"
          element={
            <CartPage
              cart={cart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
              removeFromCart={removeFromCart}
              clearCart={clearCart}
            />
          }
        />
    <Route
  path="/checkout"
  element={
    <CheckoutPage
      cart={cart}
      clearCart={clearCart}
      user={user}
    />
  }
/>
<Route path="/success" element={<SuccessPage />} />


        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/product/:id"
          element={<ProductDetails addToCart={addToCart} />}
        />
      </Routes>
    </>
  );
}
