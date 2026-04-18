/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const PRODUCTS = [
  {
    id: '1',
    name: 'Sepatu Samba OG',
    category: 'Originals',
    price: 25.48,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=400&h=400&fit=crop',
    stock: 12
  },
  {
    id: '2',
    name: 'Sepatu Handball Spezial',
    category: 'Originals',
    price: 25.48,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400&h=400&fit=crop',
    stock: 8
  },
  {
    id: '3',
    name: 'Sepatu SL 72 RS',
    category: 'Originals',
    price: 25.48,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=400&h=400&fit=crop',
    stock: 45
  },
  {
    id: '4',
    name: "Sepatu Superstar II",
    category: "Women's Boots",
    price: 25.48,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=400&h=400&fit=crop',
    stock: 22
  },
  {
    id: '5',
    name: 'Sepatu Samba JP',
    category: 'Originals',
    price: 25.48,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=400&h=400&fit=crop',
    stock: 15
  },
  {
    id: '6',
    name: 'Sepatu Superstar II',
    category: 'Originals',
    price: 25.48,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?q=80&w=400&h=400&fit=crop',
    stock: 31
  },
  {
    id: '7',
    name: 'Gonz Jabbar HI',
    category: 'Originals',
    price: 25.48,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=400&h=400&fit=crop',
    stock: 5
  },
  {
    id: '8',
    name: 'Sepatu Handball Spezial',
    category: "Women's Boots",
    price: 25.48,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=400&h=400&fit=crop',
    stock: 9
  }
];

export const STATS = [
  { label: 'Total Revenue', value: 'USD 382.17', change: '+21.67%', isPositive: true },
  { label: 'Total Transactions', value: '637,902', change: '+21.67%', isPositive: true },
  { label: 'Total Products', value: '256,600', change: '+21.67%', isPositive: true },
  { label: 'Total Shipments', value: '10,580', change: '+21.67%', isPositive: true },
];

export const RECENT_ORDERS = [
  { id: 'GSK7384294834', product: 'SL 72 RS', time: '01/02/2026, 12:00', status: 'Delivered', quantity: 3, price: 'USD 25.48', customer: 'James Carter', avatar: 'https://i.pravatar.cc/150?u=james' },
  { id: 'GSK7384294835', product: 'Superstar II', time: '01/03/2026, 12:00', status: 'Processing', quantity: 3, price: 'USD 25.48', customer: 'Olivia Roberts', avatar: 'https://i.pravatar.cc/150?u=olivia' },
  { id: 'GSK7384294836', product: 'Samba OG', time: '01/04/2026, 10:00', status: 'Shipped', quantity: 1, price: 'USD 25.48', customer: 'Sophia Martinez', avatar: 'https://i.pravatar.cc/150?u=sophia' },
];

export const FINANCE_STATS = [
  { label: 'Total Earnings', value: '57.32', change: '+21.67%', subtext: 'Than last week' },
  { label: "This Month's Total", value: '40.63', change: '+21.67%', subtext: 'Than last week' },
  { label: 'Pending', value: '25.48', change: '+21.67%', subtext: 'Than last week' },
  { label: 'Released', value: '38.22', change: '+21.67%', subtext: 'Than last week' },
];

export const SALES_PERFORMANCE_DATA = [
  { name: 'Apr', orders: 4000, revenue: 2400 },
  { name: 'May', orders: 5500, revenue: 3800 },
  { name: 'Jun', orders: 4800, revenue: 3100 },
  { name: 'Jul', orders: 5200, revenue: 3600 },
  { name: 'Aug', orders: 6100, revenue: 4200 },
  { name: 'Sep', orders: 4400, revenue: 2900 },
  { name: 'Okt', orders: 5800, revenue: 3900 },
  { name: 'Nov', orders: 4900, revenue: 3200 },
  { name: 'Dec', orders: 5400, revenue: 3700 },
];

export const EARNINGS_BREAKDOWN = [
  { id: 'INV-001', date: 'July 12, 2025', customer: 'Alex Rivera', amount: 382.17, status: 'Completed' },
  { id: 'INV-002', date: 'July 11, 2025', customer: 'Sofia Chen', amount: 125.44, status: 'Pending' },
  { id: 'INV-003', date: 'July 11, 2025', customer: 'Mark Thompson', amount: 890.00, status: 'Released' },
  { id: 'INV-004', date: 'July 10, 2025', customer: 'Elena Gilbert', amount: 24.50, status: 'Completed' },
  { id: 'INV-005', date: 'July 09, 2025', customer: 'Damon Salvatore', amount: 56.78, status: 'Completed' },
];