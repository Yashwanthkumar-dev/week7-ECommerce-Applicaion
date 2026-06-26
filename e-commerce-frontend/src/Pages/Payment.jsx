import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPayment } from "../api/paymentApi";
import { useCart } from "../context/CartContext";

const Payment = () => {
  const [method, setMethod] = useState("UPI");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { clearCart } = useCart();

  const orderId = localStorage.getItem("orderId");

  const handlePayment = async () => {
    if (!orderId) {
      alert("Order not found 😅");
      return;
    }

    try {
      setLoading(true);

      const res = await createPayment(orderId, method);

      console.log(res.data);

      alert("Payment Successful 🎉");

      // clear everything
      clearCart();
      localStorage.removeItem("orderId");
      localStorage.removeItem("orderAmount");

      navigate("/homepage");
    } catch (err) {
      console.log(err);
      alert(err.response?.data || "Payment Failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-white flex items-center justify-center">
      <div className="bg-white/5 p-8 rounded-xl w-96">

        <h1 className="text-2xl mb-4">Payment 💳</h1>

        <p className="text-white/60 mb-4">
          Order ID: {orderId}
        </p>

        {/* METHODS */}
        <div className="space-y-3 mb-6">

          <label>
            <input
              type="radio"
              value="UPI"
              checked={method === "UPI"}
              onChange={(e) => setMethod(e.target.value)}
            />
            UPI
          </label>

          <label className="block">
            <input
              type="radio"
              value="CARD"
              checked={method === "CARD"}
              onChange={(e) => setMethod(e.target.value)}
            />
            CARD
          </label>

          <label className="block">
            <input
              type="radio"
              value="COD"
              checked={method === "COD"}
              onChange={(e) => setMethod(e.target.value)}
            />
            COD
          </label>

        </div>

        <button
          onClick={handlePayment}
          disabled={loading}
          className="bg-blue-600 w-full py-2 rounded-lg"
        >
          {loading ? "Processing..." : "Pay Now 🚀"}
        </button>

      </div>
    </div>
  );
};

export default Payment;