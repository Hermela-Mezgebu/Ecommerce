import React from "react";
import { motion } from "framer-motion";
import {
  Truck,
  WalletCards,
  Headphones,
  ChevronDown,
  ArrowUpRight,
  Search,
} from "lucide-react";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

/* animation */
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export default function Footer() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-emerald-100 selection:text-emerald-900">
      
      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<Truck className="w-8 h-8 text-emerald-800" />}
            title="Free Shipping"
            desc="Free shipping for order above $50"
          />
          <FeatureCard
            icon={<WalletCards className="w-8 h-8 text-emerald-800" />}
            title="Flexible Payment"
            desc="Multiple secure payment options"
          />
          <FeatureCard
            icon={<Headphones className="w-8 h-8 text-emerald-800" />}
            title="24×7 Support"
            desc="We support online all days."
          />
        </div>
      </section>

      {/* Newsletter */}
      <section className="relative py-24 overflow-hidden bg-[#f9faf5]">
        <div className="absolute inset-0 bg-white/40 pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.p {...fadeInUp} className="text-gray-500 mb-4">
            Our Newsletter
          </motion.p>

          <motion.h2
            {...fadeInUp}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Subscribe to Our Newsletter to <br />
            Get <span className="text-emerald-600">Updates on Our Latest Offers</span>
          </motion.h2>

          <motion.p
            {...fadeInUp}
            transition={{ delay: 0.2 }}
            className="text-gray-500 mb-10"
          >
            Get 25% off on your first order
          </motion.p>

          <motion.div
            {...fadeInUp}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto"
          >
            <input
              type="email"
              placeholder="Enter Email Address"
              className="w-full px-6 py-4 rounded-full bg-white shadow-sm focus:ring-2 focus:ring-emerald-500 outline-none"
            />
            <button className="px-10 py-4 bg-[#fbb419] hover:bg-amber-500 text-gray-900 font-bold rounded-full">
              Subscribe
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1b7a54] text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 mb-16">
            
            {/* Brand */}
            <div className="lg:col-span-4 space-y-6">
              <h3 className="text-2xl font-bold">
                Grocery<span className="text-amber-400">.</span>
              </h3>

              <p className="text-emerald-100/70">
                Lorem ipsum dolor sit amet consectetur.
              </p>

              <div className="flex gap-4">
               <SocialIcon icon={<FaFacebook size={18} />} />
<SocialIcon icon={<FaTwitter size={18} />} />
<SocialIcon icon={<FaInstagram size={18} />} />
<SocialIcon icon={<FaYoutube size={18} />} />
              </div>
            </div>

            {/* Columns */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
              <FooterColumn title="Company" links={["About", "Blog"]} />
              <FooterColumn title="Support" links={["Account", "FAQ"]} />
              <FooterColumn title="Legal" links={["Privacy"]} />
              <FooterColumn
                title="Contact"
                content={["+123456", "email@test.com"]}
              />
            </div>
          </div>

          <div className="border-t pt-6 flex justify-between text-sm text-emerald-100/60">
            <p>© 2024 Grocery</p>

            <div className="flex gap-4">
              <span>English</span>
              <span>|</span>
              <span>USD</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating UI */}
      <div className="fixed bottom-12 left-12 hidden sm:block">
        <div className="bg-white/60 px-10 py-12 rounded-[50px] shadow-2xl">
          <div className="flex items-center gap-2 text-3xl font-bold">
            <ArrowUpRight size={40} />
            Visit site
          </div>
        </div>
      </div>

      <div className="fixed bottom-12 right-12 hidden sm:block">
        <div className="bg-emerald-200/40 w-40 h-40 rounded-[40px] flex items-center justify-center">
          <Search size={60} />
        </div>
      </div>
    </div>
  );
}

/* components */

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="flex gap-4 p-6 hover:bg-emerald-50/50 rounded-2xl">
      <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center">
        {icon}
      </div>
      <div>
        <h4 className="font-bold">{title}</h4>
        <p className="text-gray-500 text-sm">{desc}</p>
      </div>
    </div>
  );
}

function SocialIcon({ icon }) {
  return (
    <a className="w-10 h-10 border rounded-full flex items-center justify-center">
      {icon}
    </a>
  );
}

function FooterColumn({ title, links, content }) {
  return (
    <div className="space-y-4">
      <h4 className="font-bold">{title}</h4>
      <ul className="space-y-2">
        {links &&
          links.map((l) => (
            <li key={l}>
              <a href="#">{l}</a>
            </li>
          ))}
        {content &&
          content.map((c) => <li key={c}>{c}</li>)}
      </ul>
    </div>
  );
}