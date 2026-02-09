import { useNavigate } from "react-router-dom";
import { placeOrder } from "../api/orders";

export default function CheckoutPage({ cart, clearCart, user }) {
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-2xl font-bold">Your cart is empty 🛒</h2>
      </div>
    );
  }

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.cartQty,
    0
  );

  // ✅ PAY NOW FUNCTION
  const handlePayNow = async () => {
    try {
      await placeOrder({
        cartItems: cart,
        totalPrice: subtotal,
        userEmail: user?.email || "guest",
      });

      alert("✅ Payment Successful! Order Saved.");

      clearCart(); // empty cart after payment

      navigate("/success");
    } catch (error) {
      alert("❌ Payment Failed!");
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 to-indigo-300 flex justify-center items-center p-6">
      <div className="bg-white w-full max-w-6xl rounded-3xl shadow-2xl p-10">

        {/* ✅ Checkout Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* LEFT SIDE */}
          <div>
            <h2 className="text-xl font-bold mb-6 text-indigo-700">
              Items ({cart.length})
            </h2>

            <div className="space-y-6">
              {cart.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center bg-indigo-50 p-5 rounded-2xl shadow-md border border-indigo-200"
                >
                  <div className="flex gap-4 items-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 rounded-xl object-cover shadow"
                    />

                    <div>
                      <h3 className="font-bold text-lg text-indigo-800">
                        {item.name}
                      </h3>
                      <p className="text-gray-500 text-sm">
                        Qty: {item.cartQty}
                      </p>
                    </div>
                  </div>

                  <p className="font-bold text-indigo-700 text-lg">
                    {item.price * item.cartQty} Birr
                  </p>
                </div>
              ))}
            </div>

            {/* SUMMARY */}
            <div className="mt-10 bg-indigo-50 p-6 rounded-2xl border border-indigo-200 shadow-md">
              <h3 className="font-bold text-lg mb-4 text-indigo-700">
                Order Summary
              </h3>

              <div className="flex justify-between mb-2">
                <span>Total</span>
                <span className="font-bold">{subtotal} Birr</span>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE PAYMENT */}
          <div className="bg-white rounded-2xl shadow-xl border border-indigo-200 p-8">
            <h2 className="text-xl font-bold mb-6 text-indigo-700">
              Checkout Payment
            </h2>

            <div className="space-y-4">
              <input
                placeholder="Cardholder Name"
                className="w-full border p-3 rounded-xl"
              />

              <input
                placeholder="Card Number"
                className="w-full border p-3 rounded-xl"
              />

              <div className="flex gap-4">
                <input
                  placeholder="Expiration"
                  className="w-1/2 border p-3 rounded-xl"
                />

                <input
                  placeholder="CVC"
                  className="w-1/2 border p-3 rounded-xl"
                />
              </div>

              {/* ✅ PAY NOW BUTTON */}
              <button
                onClick={handlePayNow}
                className="w-full mt-6 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold py-3 rounded-xl shadow-lg hover:scale-105 transition"
              >
                Pay Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
