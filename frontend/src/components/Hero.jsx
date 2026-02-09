import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="bg-emerald-50">
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800 leading-tight mb-6">
            The best <br />
            <span className="text-emerald-600">Organic Products</span> Online
          </h1>

          <p className="text-gray-600 text-lg mb-8">
            Save up to 50% off on your first order from local Ethiopian markets 🇪🇹
          </p>

          {/* Email + button */}
          <div className="flex max-w-md bg-white rounded-full shadow overflow-hidden">
            <input
              type="email"
              placeholder="Your Email Address"
              className="flex-1 px-6 py-4 outline-none text-gray-700"
            />
            <button className="bg-emerald-600 text-white px-8 font-semibold hover:bg-emerald-700 transition">
              Subscribe
            </button>
          </div>

          {/* Optional shop link */}
          <div className="mt-6">
            <Link
              to="/products"
              className="text-emerald-700 font-semibold hover:underline"
            >
              Shop Now →
            </Link>
          </div>
        </div>

        {/* Right image */}
        <div className="flex justify-center">
         <img
  src="/images/image.png"
  alt="Organic groceries"
  className="w-full max-w-4xl"
 />




        </div>
      </div>
    </section>
  );
}
