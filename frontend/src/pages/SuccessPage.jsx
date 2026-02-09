import { Link } from "react-router-dom";

export default function SuccessPage() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-green-100">
      <h1 className="text-4xl font-bold text-green-700 mb-4">
        ✅ Order Successful!
      </h1>

      <p className="text-lg text-gray-700 mb-6">
        Thank you for shopping with Ethiopian Market 🇪🇹
      </p>

      <Link
        to="/products"
        className="bg-green-600 text-white px-6 py-3 rounded-xl shadow hover:bg-green-700"
      >
        Continue Shopping
      </Link>
    </div>
  );
}
