import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// ✅ GET ALL ORDERS
export const getOrders = async () => {
  const res = await API.get("/orders");
  return res.data;
};

// ✅ CREATE ORDER (used in checkout)
export const placeOrder = async (orderData) => {
  const res = await API.post("/orders", orderData);
  return res.data;
};

// ✅ UPDATE ORDER STATUS
export const updateOrderStatus = async (id, status) => {
  const res = await API.put(`/orders/${id}/status`, { status });
  return res.data;
};