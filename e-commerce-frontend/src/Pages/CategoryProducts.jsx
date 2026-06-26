import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductsByCategory } from "../api/categoryApi";

const CategoryProducts = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await getProductsByCategory(categoryId);
        setProducts(res.data || []);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [categoryId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center text-white">
        Loading Category Products...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F172A] text-white p-6">

      {/* BACK */}
      <button
        onClick={() => navigate("/homepage")}
        className="mb-6 text-white/60 hover:text-white"
      >
        ← Back
      </button>

      {/* EMPTY */}
      {products.length === 0 ? (
        <p className="text-white/60">No products found in this category</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => navigate(`/product/${product.id}`)}
              className="
                bg-white/5
                border border-white/10
                rounded-2xl
                overflow-hidden
                cursor-pointer
                hover:border-blue-500
                transition
              "
            >

              {/* IMAGE FIX */}
              <img
                src={
                  product.image
                    ? `http://localhost:8081/uploads/${product.image}`
                    : "https://placehold.co/600x400?text=No+Image"
                }
                alt={product.productName}
                className="h-56 w-full object-cover"
              />

              <div className="p-4">

                <h3 className="font-semibold">
                  {product.productName}
                </h3>

                <p className="text-blue-400 font-bold">
                  ₹{product.price}
                </p>

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
};

export default CategoryProducts;