import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCategories } from "../api/categoryApi";

const Category = () => {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getCategories();
        setCategories(res.data || []);
      } catch (err) {
        console.log(err);
      }
    };

    load();
  }, []);

  return (
    <section className="bg-[#0F172A] py-16 px-4">

      <h2 className="text-4xl font-bold text-white text-center mb-12">
        Shop By Category
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

        {categories.length === 0 ? (
          <p className="text-white/60 col-span-full text-center">
            No categories found
          </p>
        ) : (
          categories.map((category) => (
            <div
              key={category.id}
              onClick={() =>
                navigate(`/products/category/${category.id}`)
              }
              className="
                bg-white/5
                border border-white/10
                rounded-2xl
                p-6
                text-center
                cursor-pointer
                hover:border-[#2563EB]
                hover:-translate-y-2
                transition-all
              "
            >
              <h3 className="text-white font-semibold">
                {category.categoryName}
              </h3>
            </div>
          ))
        )}

      </div>
    </section>
  );
};

export default Category;