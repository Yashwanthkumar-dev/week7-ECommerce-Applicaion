import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import { createOrder } from "../api/orderApi";

const Checkout = () => {
  const [loading, setLoading] = useState(false);
  const { cart, updateQuantity, removeFromCart, clearCart, totalPrice } = useCart();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleOrder = async () => {
    if (!user || !user.id) {
      alert("Please login again");
      return;
    }

    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }

    const items = cart.map((item) => ({
      productId: item.id,
      quantity: item.quantity,
    }));

    try {
      setLoading(true);
      const res = await createOrder(user.id, items);
      console.log(res.data);
      alert("Order placed successfully 🎉");
      clearCart();
      navigate("/homepage");
    } catch (err) {
      console.log(err);
      alert(err.response?.data || "Order failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0F172A] text-white">
      <div className="p-8 bg-white/5 rounded-xl border border-white/10 w-full max-w-md">
        <h1 className="text-xl mb-4">Checkout</h1>

        {cart.length === 0 ? (
          <p className="text-white/50 text-sm">Your cart is empty.</p>
        ) : (
          <div className="mb-4 space-y-3">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between text-sm border-b border-white/10 pb-2"
              >
                <div className="flex-1">
                  <p className="text-white/90">{item.name}</p>
                  <p className="text-white/50 text-xs">
                    ₹{item.price} x {item.quantity} = ₹
                    {(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {/* decrease */}
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-7 h-7 flex items-center justify-center bg-white/10 rounded hover:bg-white/20"
                  >
                    <Minus size={14} />
                  </button>

                  <span className="w-6 text-center">{item.quantity}</span>

                  {/* increase */}
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-7 h-7 flex items-center justify-center bg-white/10 rounded hover:bg-white/20"
                  >
                    <Plus size={14} />
                  </button>

                  {/* remove */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="w-7 h-7 flex items-center justify-center text-red-400 hover:bg-red-500/10 rounded ml-1"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-between font-semibold mb-4 border-t border-white/10 pt-2">
          <span>Total</span>
          <span>₹{totalPrice.toFixed(2)}</span>
        </div>

        <button
          onClick={handleOrder}
          disabled={loading || cart.length === 0}
          className="w-full bg-green-600 px-6 py-3 rounded disabled:opacity-40"
        >
          {loading ? "Placing..." : "Place Order"}
        </button>
      </div>
    </div>
  );
};

export default Checkout;