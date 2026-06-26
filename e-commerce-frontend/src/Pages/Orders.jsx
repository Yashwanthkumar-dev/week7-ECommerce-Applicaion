import { useEffect, useState } from "react";
import { getUserOrders, cancelOrder } from "../api/orderApi";

const statusColors = {
  PENDING: "bg-yellow-500/10 text-yellow-400",
  CANCELLED: "bg-red-500/10 text-red-400",
  DELIVERED: "bg-green-500/10 text-green-400",
  SHIPPED: "bg-blue-500/10 text-blue-400",
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchOrders = async () => {
    if (!user || !user.id) return;
    try {
      const res = await getUserOrders(user.id);
      const sorted = [...res.data].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
      );
      setOrders(sorted);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchOrders();
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm("Order cancel pannanuma?")) return;
    try {
      setCancellingId(id);
      await cancelOrder(id);
      fetchOrders();
    } catch (err) {
      console.log(err);
      alert(err.response?.data || "Cancel failed");
    } finally {
      setCancellingId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0F172A] text-white">
        Loading orders...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F172A] text-white px-4 py-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">My Orders</h1>

        {orders.length === 0 ? (
          <p className="text-white/50">No orders yet. Go shop something 🛒</p>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white/5 border border-white/10 rounded-xl p-5"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-sm text-white/50">Order #{order.id}</p>
                    <p className="text-xs text-white/40">
                      {new Date(order.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      statusColors[order.status] || "bg-white/10 text-white/60"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="space-y-1 mb-3">
                  {order.orderItems?.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between text-sm text-white/70"
                    >
                      <span>
                        {item.product?.productName || "Product"} x{" "}
                        {item.quantity}
                      </span>
                      <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center border-t border-white/10 pt-3">
                  <span className="font-semibold">
                    Total: ₹{order.total_amount?.toFixed(2)}
                  </span>

                  {order.status === "PENDING" && (
                    <button
                      onClick={() => handleCancel(order.id)}
                      disabled={cancellingId === order.id}
                      className="text-xs text-red-400 border border-red-400/30 px-3 py-1.5 rounded hover:bg-red-500/10 disabled:opacity-40"
                    >
                      {cancellingId === order.id
                        ? "Cancelling..."
                        : "Cancel Order"}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
