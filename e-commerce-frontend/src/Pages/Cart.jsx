import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart, clearCart, totalPrice } = useCart();
  const navigate = useNavigate();

  console.log("CART UI:", cart);

  return (
    <div className="min-h-screen bg-[#0F172A] text-white p-6">
      <h1 className="text-3xl font-bold mb-6">Your Cart 🛒</h1>

      {cart.length === 0 ? (
        <p className="text-white/60">Cart is empty</p>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white/5 p-4 rounded-xl"
              >
                {/* LEFT SIDE */}
                <div className="flex items-center gap-4">

                  {/* IMAGE */}
                  <img
                    src={
                      item.image
                        ? `http://localhost:8081/uploads/${item.image}`
                        : "https://placehold.co/80x80?text=No+Image"
                    }
                    alt={item.productName}
                    className="w-16 h-16 object-cover rounded-lg"
                  />

                  {/* DETAILS */}
                  <div>
                    <h2 className="font-semibold">{item.productName}</h2>
                    <p className="text-white/60">
                      ₹{item.price} × {item.quantity}
                    </p>
                  </div>
                </div>

                {/* REMOVE */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-400"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* TOTAL */}
          <div className="mt-6 text-xl">
            Total: ₹{totalPrice}
          </div>

          {/* ACTIONS */}
          <div className="flex gap-4 mt-6">
            <button
              onClick={clearCart}
              className="bg-red-500 px-4 py-2 rounded"
            >
              Clear Cart
            </button>

            <button
              onClick={() => navigate("/checkout")}
              className="bg-green-500 px-4 py-2 rounded"
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;