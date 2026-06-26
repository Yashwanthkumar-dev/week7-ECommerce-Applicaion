import bannerImage from "../assets/banner-image.avif";
import Category from "../Components/Category";
import FeaturedProducts from "../Components/FeaturedProduct";
import WhyChooseUs from "../Components/WhyChooseUs";

const Home = () => {
  return (
    <div className="bg-[#0F172A]">
      {/* Hero Section */}
      <section className="relative h-screen">
        <img
          src={bannerImage}
          alt="Tech-cart banner image"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="absolute inset-0 flex items-center px-6 md:px-16 lg:px-24">
          <div className="max-w-2xl text-white">
            <h1 className="font-space text-4xl md:text-6xl font-bold leading-tight mb-6">
              Level Up <span className="text-[#22D3EE]">Your Setup</span>
            </h1>

            <p className="font-inter text-white/80 text-base md:text-lg leading-relaxed mb-8">
              Discover high-performance gaming gear designed for speed, comfort,
              and control. Built for players who never settle.
            </p>

            <button className="bg-[#2563EB] hover:bg-[#1d4ed8] transition-all duration-300 px-8 py-3 rounded-lg font-semibold">
              Shop Now
            </button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 px-4">
        <Category />
      </section>

      {/* Featured product */}
      <section>
        <FeaturedProducts />
      </section>

      {/* Why choose us */}
      <section>
        <WhyChooseUs/>
      </section>
    </div>
  );
};

export default Home;
