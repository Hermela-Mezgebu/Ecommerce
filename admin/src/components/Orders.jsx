import { useEffect, useState } from "react";
import { getOrders, updateOrderStatus } from "../api/orders";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const data = await getOrders();
      setOrders(data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleStatusChange = async (id, status) => {
    await updateOrderStatus(id, status);
    fetchOrders();
  };

  return (
    <div className="p-8 text-white">
      <h1 className="text-2xl font-bold mb-6">Orders</h1>

      {orders.map((order) => (
        <div key={order._id} className="bg-[#15161A] p-6 rounded-xl mb-4">
          <p>User: {order.userEmail}</p>
          <p>Total: {order.totalPrice} Birr</p>
          <p>Status: {order.status}</p>

          <select
            value={order.status}
            onChange={(e) =>
              handleStatusChange(order._id, e.target.value)
            }
            className="mt-2 p-2 bg-black"
          >
            <option>Pending</option>
            <option>Shipped</option>
            <option>Delivered</option>
          </select>
        </div>
      ))}
    </div>
  );
}