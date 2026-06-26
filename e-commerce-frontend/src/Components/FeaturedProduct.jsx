import { useEffect, useState } from "react";
import { getAllProducts } from "../api/productApi";import { useNavigate } from "react-router-dom";

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await getAllProducts();
        setProducts(response.data.slice(0, 8));
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  if (loading) {
    return (
      <section className="py-20 bg-[#0F172A]">
        <div className="text-center text-white">Loading Products...</div>
      </section>
    );
  }

  return (
    <section className="bg-[#0F172A] py-20 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="font-space text-4xl md:text-5xl font-bold text-white">
            Featured Products
          </h2>

          <p className="text-white/60 mt-4 max-w-2xl mx-auto">
            Discover our most popular gaming accessories and high-performance gear built for gamers.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white/3 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden hover:border-[#2563EB] hover:-translate-y-2 transition-all duration-300"
            >
              {/* Image */}
              <div className="h-56 overflow-hidden">
                <img
                  src={`http://localhost:8081/uploads/${product.image}`}
                  alt={product.productName}
                  className="w-full h-full object-cover hover:scale-110 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-space text-xl font-semibold text-white mb-2">
                  {product.productName}
                </h3>

                <p className="text-white/60 text-sm line-clamp-2 mb-4">
                  {product.shortDescription}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-[#2563EB] text-xl font-bold">
                    ₹{product.price}
                  </span>

                  <button
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="px-4 py-2 bg-[#2563EB] hover:bg-[#1d4ed8] rounded-lg text-white transition"
                  >
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturedProducts;