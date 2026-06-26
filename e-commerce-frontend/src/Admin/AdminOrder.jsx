import { useEffect, useState } from "react";
import { getAllOrders, updateOrderStatus } from "../api/orderApi";

const statusOptions = ["PENDING", "SHIPPED", "DELIVERED", "CANCELLED"];

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = async () => {
    try {
      const res = await getAllOrders();
      console.log("ORDER DATA:", res.data); 
      setOrders(res.data);
    } catch (err) {
      console.log("ORDER FETCH ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchOrders();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      setUpdatingId(id);
      await updateOrderStatus(id, newStatus);
      fetchOrders();
    } catch (err) {
      console.log(err);
      alert(err.response?.data || "Update failed");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <p className="text-white/50">Loading orders...</p>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-white/50 border-b border-white/10">
            <th className="py-2 pr-4">Order ID</th>
            <th className="py-2 pr-4">Customer</th>
            <th className="py-2 pr-4">Total</th>
            <th className="py-2 pr-4">Date</th>
            <th className="py-2 pr-4">Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-b border-white/5">
              <td className="py-3 pr-4">#{order.id}</td>
              <td className="py-3 pr-4">
                {order.user?.name || "—"}
                <div className="text-white/40 text-xs">{order.user?.email}</div>
              </td>
              <td className="py-3 pr-4">₹{order.total_amount?.toFixed(2)}</td>
              <td className="py-3 pr-4 text-white/60">
                {new Date(order.createdAt).toLocaleDateString("en-IN")}
              </td>
              <td className="py-3 pr-4">
                <select
                  value={order.status}
                  disabled={updatingId === order.id}
                  onChange={(e) => handleStatusChange(order.id, e.target.value)}
                  className="bg-white/5 border border-white/10 rounded px-2 py-1 text-xs"
                >
                  {statusOptions.map((s) => (
                    <option key={s} value={s} className="bg-[#0F172A]">
                      {s}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminOrders;