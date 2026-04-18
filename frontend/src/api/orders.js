import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// ✅ CREATE ORDER
export const placeOrder = async (orderData) => {
  const { data } = await API.post("/orders", orderData);
  return data;
};

// ✅ GET ALL ORDERS (ADMIN)
export const getOrders = async () => {
  const { data } = await API.get("/orders");
  return data;
};

// ✅ UPDATE ORDER STATUS
export const updateOrderStatus = async (id, status) => {
  const { data } = await API.put(`/orders/${id}/status`, { status });
  return data;
};