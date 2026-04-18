/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Bell, 
  Share2, 
  MoreHorizontal, 
  TrendingUp, 
  Calendar, 
  ChevronDown, 
  Search, 
  Download, 
  Filter, 
  UserPlus
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell
} from 'recharts';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { FINANCE_STATS, SALES_PERFORMANCE_DATA, EARNINGS_BREAKDOWN } from '../constants';

const CUSTOMER_VOLUME_DATA = [
  { name: 'New Customer', value: 15, color: '#10B981' },
  { name: 'Current Customer', value: 85, color: '#1F2025' },
];

export default function Finance() {
  return (
    <div className="flex-1 min-h-screen bg-[#090A0C] p-8 text-white">
      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Finance</h1>
        <div className="flex items-center gap-4">
          <button className="w-10 h-10 flex items-center justify-center bg-[#15161A] rounded-xl text-gray-400 hover:text-white transition-colors border border-white/5">
            <Bell size={20} />
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/5 rounded-xl text-sm font-medium text-gray-400 hover:text-white transition-colors">
            <Share2 size={18} /> Share
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-12 gap-6 mb-8">
        <div className="col-span-8 grid grid-cols-2 gap-6">
          {FINANCE_STATS.map((stat, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={i} 
              className="bg-[#15161A] p-6 rounded-2xl border border-white/5 relative group overflow-hidden"
            >
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">{stat.label}</span>
                <MoreHorizontal size={18} className="text-gray-700 cursor-pointer" />
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-1">USD {stat.value}</h3>
                  <p className="text-[10px] text-gray-600 font-medium uppercase tracking-widest">{stat.subtext}</p>
                </div>
                <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-lg">
                  <TrendingUp size={10} />
                  {stat.change}
                </div>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-emerald-500/20 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Sales Distribution Card */}
        <div className="col-span-4 bg-[#15161A] p-6 rounded-2xl border border-white/5 flex flex-col">
           <div className="flex justify-between items-center mb-6">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Sales Distribution</span>
              <MoreHorizontal size={18} className="text-gray-700 cursor-pointer" />
           </div>
           <div className="mb-6">
              <h3 className="text-3xl font-bold mb-1">USD 95.54</h3>
              <div className="flex items-center gap-2">
                 <span className="text-[10px] text-gray-600 font-medium uppercase tracking-widest">Total Product Sales</span>
                 <span className="text-[10px] font-bold text-emerald-500">+21.67%</span>
              </div>
           </div>

           <div className="space-y-4">
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Than last week</p>
              <div className="grid grid-cols-3 gap-4 text-[10px] font-bold uppercase">
                 <div>
                    <span className="text-gray-600 block mb-1">• Adidas</span>
                    <span className="text-white">USD 57.32</span>
                 </div>
                 <div>
                    <span className="text-gray-600 block mb-1">• Nike</span>
                    <span className="text-white">USD 25.48</span>
                 </div>
                 <div>
                    <span className="text-gray-600 block mb-1">• Puma</span>
                    <span className="text-white">USD 38.22</span>
                 </div>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden flex gap-0.5">
                 <div className="h-full bg-emerald-500" style={{ width: '50%' }} />
                 <div className="h-full bg-yellow-500" style={{ width: '30%' }} />
                 <div className="h-full bg-blue-500" style={{ width: '20%' }} />
              </div>
           </div>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-12 gap-6 mb-8">
        {/* Sales Performance Chart */}
        <div className="col-span-8 bg-[#15161A] p-6 rounded-3xl border border-white/5 shadow-2xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-lg font-bold mb-1">Sales Performance</h2>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/5 rounded-xl text-xs font-medium text-gray-400">
              <Calendar size={14} /> July 09 - July 16 2025 <ChevronDown size={14} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-12 mb-8">
            <div className="flex items-center gap-4">
              <div>
                <p className="text-xs text-gray-500 font-medium mb-1 uppercase tracking-wider">Total Orders</p>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold">256,600</span>
                  <span className="text-[10px] text-emerald-500 font-bold flex items-center gap-0.5 bg-emerald-500/10 px-1.5 py-0.5 rounded-lg">
                    <TrendingUp size={10} /> +21.67%
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div>
                <p className="text-xs text-gray-500 font-medium mb-1 uppercase tracking-wider">Total Revenue</p>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold">USD 382.17</span>
                  <span className="text-[10px] text-emerald-500 font-bold flex items-center gap-0.5 bg-emerald-500/10 px-1.5 py-0.5 rounded-lg">
                    <TrendingUp size={10} /> +21.67%
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[300px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SALES_PERFORMANCE_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#4B5563', fontSize: 10, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#4B5563', fontSize: 10, fontWeight: 600 }}
                  tickFormatter={(value) => `${value / 1000}K`}
                />
                <Tooltip 
                  cursor={{ fill: '#ffffff05' }}
                  contentStyle={{ 
                    backgroundColor: '#15161A', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="orders" fill="#EAB308" radius={[4, 4, 0, 0]} barSize={12} />
                <Bar dataKey="revenue" fill="#10B981" radius={[4, 4, 0, 0]} barSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Customer Column */}
        <div className="col-span-4 space-y-6">
           <div className="bg-[#15161A] p-6 rounded-3xl border border-white/5 flex flex-col items-center">
              <div className="w-full flex justify-between items-center mb-6">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Customer Volume</span>
                <MoreHorizontal size={18} className="text-gray-700 cursor-pointer" />
              </div>
              
              <div className="relative w-48 h-48 flex items-center justify-center mb-6">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                       <Pie
                          data={CUSTOMER_VOLUME_DATA}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={0}
                          dataKey="value"
                          startAngle={90}
                          endAngle={450}
                       >
                          {CUSTOMER_VOLUME_DATA.map((entry, index) => (
                             <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                          ))}
                       </Pie>
                    </PieChart>
                 </ResponsiveContainer>
                 <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold">+15%</span>
                    <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">New Customer</span>
                 </div>
              </div>

              <div className="w-full space-y-3">
                 <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest">
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-emerald-500" />
                       <span className="text-gray-400">New Customer</span>
                    </div>
                 </div>
                 <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest">
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-white/5" />
                       <span className="text-gray-400">Current Customer</span>
                    </div>
                 </div>
              </div>
           </div>

           <div className="bg-[#15161A] p-6 rounded-3xl border border-white/5">
              <div className="flex justify-between items-center mb-4">
                 <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Customer Growth</span>
                 <MoreHorizontal size={18} className="text-gray-700 cursor-pointer" />
              </div>
              <div className="flex items-center justify-between mb-4">
                 <span className="text-3xl font-bold italic">76%</span>
                 <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-500">
                    <TrendingUp size={10} /> +21.67%
                    <span className="text-gray-600 block lowercase ml-1 tracking-normal font-medium">Than last week</span>
                 </div>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden flex mb-4">
                 <div className="h-full bg-emerald-500" style={{ width: '76%' }} />
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600 font-medium">
                 <UserPlus size={14} /> 185,854 (+2k)
              </div>
           </div>
        </div>
      </div>

      {/* Earnings Breakdown Table */}
      <div className="bg-[#15161A] rounded-3xl border border-white/5 overflow-hidden">
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <h2 className="text-lg font-bold">Earnings Breakdown</h2>
          <div className="flex items-center gap-4">
             <div className="relative">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" size={16} />
               <input 
                 type="text" 
                 placeholder="Search invoices" 
                 className="bg-white/[0.02] border border-white/5 rounded-xl pl-10 pr-4 py-2 text-sm focus:ring-1 focus:ring-emerald-500 outline-none w-64 text-gray-400"
               />
             </div>
             <div className="flex items-center gap-2 px-3 py-2 bg-white/[0.02] border border-white/5 rounded-xl text-xs font-medium text-gray-400">
               <Calendar size={14} /> July 09 - July 16 2025 <ChevronDown size={14} />
             </div>
             <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/5 rounded-xl text-xs font-bold text-gray-400 hover:text-white transition-colors">
               <Download size={16} /> Export
             </button>
          </div>
        </div>
        
        <table className="w-full text-left">
           <thead>
             <tr className="border-b border-white/5 bg-white/[0.01]">
               <th className="px-6 py-4 text-[10px] font-bold uppercase text-gray-500 tracking-widest">Invoice ID</th>
               <th className="px-6 py-4 text-[10px] font-bold uppercase text-gray-500 tracking-widest">Date</th>
               <th className="px-6 py-4 text-[10px] font-bold uppercase text-gray-500 tracking-widest">Customer</th>
               <th className="px-6 py-4 text-[10px] font-bold uppercase text-gray-500 tracking-widest">Amount</th>
               <th className="px-6 py-4 text-[10px] font-bold uppercase text-gray-500 tracking-widest">Status</th>
               <th className="px-6 py-4 text-[10px] font-bold uppercase text-gray-500 tracking-widest text-right">Action</th>
             </tr>
           </thead>
           <tbody className="divide-y divide-white/5">
             {EARNINGS_BREAKDOWN.map((invoice, i) => (
               <tr key={i} className="hover:bg-white/[0.02] transition-colors group">
                 <td className="px-6 py-5">
                   <span className="text-sm font-bold text-gray-400 font-mono tracking-tighter">{invoice.id}</span>
                 </td>
                 <td className="px-6 py-5 text-sm font-medium text-gray-500">{invoice.date}</td>
                 <td className="px-6 py-5">
                   <span className="text-sm font-bold text-white tracking-tight">{invoice.customer}</span>
                 </td>
                 <td className="px-6 py-5">
                   <span className="text-sm font-bold text-white">USD {invoice.amount}</span>
                 </td>
                 <td className="px-6 py-5">
                   <div className={cn(
                     "inline-flex items-center px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider",
                     invoice.status === 'Completed' ? "bg-emerald-500/10 text-emerald-500" :
                     invoice.status === 'Pending' ? "bg-yellow-500/10 text-yellow-500" : "bg-blue-500/10 text-blue-500"
                   )}>
                     {invoice.status}
                   </div>
                 </td>
                 <td className="px-6 py-5 text-right">
                    <button className="p-2 bg-white/5 rounded-lg text-gray-500 hover:text-white transition-all opacity-0 group-hover:opacity-100">
                       <MoreHorizontal size={16} />
                    </button>
                 </td>
               </tr>
             ))}
           </tbody>
        </table>
      </div>
    </div>
  );
}
