import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllProducts } from "../api/productApi";
const Products = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAllProducts();
        setProducts(response.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load products 😢");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product?.productName?.toLowerCase().includes(search.toLowerCase()),
    );
  }, [products, search]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex justify-center items-center text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-[#2563EB] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-white/70">Loading Products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex justify-center items-center text-white flex-col gap-4">
        <p className="text-red-400">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="bg-[#2563EB] px-6 py-2 rounded-xl"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F172A] text-white">
      {/* HERO */}
      <section className="py-20 px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold">Explore Our Products</h1>

        <p className="text-white/60 mt-4 max-w-2xl mx-auto">
          Discover premium gaming accessories and high-performance gear.
        </p>
      </section>

      {/* SEARCH */}
      <section className="max-w-7xl mx-auto px-4 mb-10">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
            w-full
            bg-white/5
            backdrop-blur-2xl
            border border-white/10
            rounded-xl
            px-4 py-3
            outline-none
            focus:border-[#2563EB]
          "
        />
      </section>

      {/* PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        {filteredProducts.length === 0 ? (
          <div className="text-center text-white/60 py-20">
            No Products Found
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="
                  bg-white/5
                  border border-white/10
                  rounded-2xl
                  overflow-hidden
                  hover:border-[#2563EB]
                  hover:-translate-y-1
                  transition-all
                  cursor-pointer
                "
              >
                {/* IMAGE */}
                <div className="h-56 overflow-hidden">
                  <img
                    src={
                      product?.image
                        ? `http://localhost:8081/uploads/${product.image}`
                        : "https://placehold.co/600x400?text=No+Image"
                    }
                    alt={product?.productName}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* DETAILS */}
                <div className="p-5">
                  <h2 className="text-xl font-semibold mb-2">
                    {product?.productName}
                  </h2>

                  <p className="text-white/60 text-sm mb-2">
                    {product?.brand || "No Brand"}
                  </p>

                  <p className="text-[#2563EB] font-bold text-xl">
                    ₹{product?.price}
                  </p>

                  {/* BUTTON */}
                  <button
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="
                      mt-5
                      w-full
                      bg-[#2563EB]
                      hover:bg-[#1d4ed8]
                      py-3
                      rounded-lg
                      font-medium
                      transition
                    "
                  >
                    View Product
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Products;
