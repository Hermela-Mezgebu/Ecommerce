import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // ✅ Add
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

  // ✅ Increase
  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item._id === id
          ? { ...item, cartQty: item.cartQty + 1 }
          : item
      )
    );
  };

  // ✅ Decrease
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
    <CartContext.Provider
      value={{ cart, addToCart, increaseQty, decreaseQty }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);