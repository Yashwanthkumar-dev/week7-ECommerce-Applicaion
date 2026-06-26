import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById } from "../api/productApi";
import { useCart } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getProductById(id);
        setProduct(res.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Product not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F172A] text-white px-4 py-16">
      <div className="max-w-6xl mx-auto">

        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-white/60 hover:text-white"
        >
          ← Back
        </button>

        <div className="grid md:grid-cols-2 bg-white/5 border border-white/10 rounded-3xl overflow-hidden">

          {/* IMAGE */}
          <div className="h-[400px]">
            <img
              src={`http://localhost:8081/uploads/${product.image}`}
              className="w-full h-full object-cover"
              alt={product.productName}
            />
          </div>

          {/* DETAILS */}
          <div className="p-8 flex flex-col justify-between">

            <div>
              <span className="text-blue-400 text-xs">
                {product.brand}
              </span>

              <h1 className="text-3xl font-bold mt-3">
                {product.productName}
              </h1>

              <p className="text-blue-400 text-2xl mt-3">
                ₹{product.price}
              </p>

              <p className="text-white/60 mt-5">
                {product.description}
              </p>
            </div>

            <button
              onClick={() => {
                console.log("ADD CLICKED", product);
                addToCart(product);
              }}
              className="mt-8 bg-blue-600 hover:bg-blue-700 py-3 rounded-xl"
            >
              Add to Cart 🛒
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetails;