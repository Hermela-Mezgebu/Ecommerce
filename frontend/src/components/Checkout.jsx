import { useState } from "react";

export default function CheckoutPage({ cart }) {
  const [paymentMethod, setPaymentMethod] = useState("");

  if (cart.length === 0) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-2xl font-bold">Your cart is empty 🛒</h2>
      </div>
    );
  }

  const placeOrder = async () => {
  try {
    const { data } = await axios.post("http://localhost:5000/api/orders", {
      user: "Hermela",
      orderItems: cartItems,
      totalPrice: cartItems.reduce((a, c) => a + c.price * c.qty, 0),
    });

    alert("Order placed!");
  } catch (err) {
    console.log(err);
  }
};

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);

  const payments = [
    { id: "cbe", name: "CBE", img: "/payments/cbe.png" },
    { id: "telebirr", name: "TeleBirr", img: "/payments/telebirr.png" },
    { id: "visa", name: "Visa", img: "/payments/visa.png" },
    { id: "mastercard", name: "MasterCard", img: "/payments/mastercard.png" },
    { id: "apollo", name: "Apollo", img: "/payments/apollo.png" },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">Checkout</h1>

      {/* Cart Items */}
      <div className="bg-white rounded-xl shadow p-4 space-y-3">
        {cart.map((item, index) => (
          <div key={index} className="flex justify-between border-b pb-2">
            <span>{item.name}</span>
            <span>{item.price} Birr</span>
          </div>
        ))}
        <div className="flex justify-between font-bold pt-2">
          <span>Total</span>
          <span>{subtotal} Birr</span>
        </div>
      </div>

      {/* Payment Methods */}
      <div>
        <h2 className="text-xl font-semibold mb-3">Payment Method</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {payments.map((method) => (
            <button
              key={method.id}
              onClick={() => setPaymentMethod(method.id)}
              className={`border rounded-xl p-4 flex items-center justify-center bg-white transition
                ${
                  paymentMethod === method.id
                    ? "border-emerald-600 ring-2 ring-emerald-400"
                    : "hover:border-gray-400"
                }`}
            >
              <img
                src={method.img}
                alt={method.name}
                className="h-10 object-contain"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Place Order */}
      <button
        disabled={!paymentMethod}
        className="w-full bg-emerald-700 text-white py-3 rounded-xl font-semibold disabled:opacity-50"
      >
        Place Order
      </button>
    </div>
  );
}
