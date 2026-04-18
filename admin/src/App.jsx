import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ProductStock from './components/ProductStock';
import AddProduct from './components/AddProduct';
import Chat from './components/Chat';
import { motion, AnimatePresence } from 'framer-motion';
import Orders from './components/Orders'; // ✅ NEW

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;

      case 'products':
        return <ProductStock onAddProduct={() => setActiveTab('addProduct')} />;

      case 'addProduct':
        return <AddProduct onCancel={() => setActiveTab('products')} />;

      case 'chat':
        return <Chat />;

      // ✅ FIXED: REAL ORDERS PAGE
      case 'orders':
        return <Orders />;

      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex bg-[#090A0C] min-h-screen font-sans selection:bg-emerald-500/30 selection:text-emerald-500">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 ml-64 min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="h-full"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}