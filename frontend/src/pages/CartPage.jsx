import { Button } from "@mui/material";

export default function CartPage({
  cart,
  removeFromCart,
  clearCart,
  increaseQty,
  decreaseQty,
}) {
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.cartQty,
    0
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">
        🛒 Your Cart
      </h1>

      {cart.length === 0 ? (
        <p className="text-center text-lg mt-10">
          Your cart is empty 😢
        </p>
      ) : (
        <>
          <div className="max-w-xl mx-auto space-y-4">
            {cart.map((item) => (
              <div
                key={item._id}
                className="border bg-white p-4 rounded-xl shadow"
              >
                <h2 className="text-xl font-semibold">{item.name}</h2>

                <p className="text-gray-600">
                  Price: {item.price} Birr
                </p>

                {/* Quantity Controls */}
                <div className="flex items-center gap-3 mt-2">
                  <Button
                    variant="outlined"
                    onClick={() => decreaseQty(item._id)}
                  >
                    −
                  </Button>

                  <span className="font-bold text-lg">
                    {item.cartQty}
                  </span>

                  <Button
                    variant="outlined"
                    onClick={() => increaseQty(item._id)}
                  >
                    +
                  </Button>
                </div>

                <p className="font-bold mt-2">
                  Subtotal: {item.price * item.cartQty} Birr
                </p>

                <Button
                  variant="contained"
                  color="error"
                  fullWidth
                  sx={{ mt: 2 }}
                  onClick={() => removeFromCart(item._id)}
                >
                  Remove ❌
                </Button>
              </div>
            ))}
          </div>

          <h2 className="text-center text-2xl font-bold mt-6">
            Total: {totalPrice} Birr
          </h2>

          <div className="text-center mt-6">
            <Button
              variant="outlined"
              color="secondary"
              onClick={clearCart}
            >
              Clear Cart 🧹
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
