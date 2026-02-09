import { useEffect, useState } from "react";
import { api } from "../api";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = () => {
    api.get("/orders")
      .then(res => setOrders(res.data))
      .catch(() => alert("Failed to load orders"));
  };

  useEffect(fetchOrders, []);

  const updateStatus = async (id, status) => {
    await api.put(`/orders/${id}/status`, { status });
    fetchOrders();
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        Admin Orders
      </h1>

      {orders.map(order => (
        <div
          key={order._id}
          className="border p-4 mb-4 rounded shadow"
        >
          <p><b>Name:</b> {order.customerName}</p>
          <p><b>Phone:</b> {order.phone}</p>
          <p><b>Total:</b> {order.totalPrice} Birr</p>
          <p>
            <b>Status:</b>{" "}
            <span className="font-bold text-blue-600">
              {order.status}
            </span>
          </p>

          <div className="mt-2 space-x-2">
            <button
              onClick={() => updateStatus(order._id, "Delivered")}
              className="bg-green-600 text-white px-3 py-1 rounded"
            >
              Delivered
            </button>

            <button
              onClick={() => updateStatus(order._id, "Cancelled")}
              className="bg-red-600 text-white px-3 py-1 rounded"
            >
              Cancel
            </button>
          </div>

          <h3 className="font-semibold mt-2">Items:</h3>
          {order.items.map((item, i) => (
            <p key={i}>
              {item.name} x {item.quantity}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}
