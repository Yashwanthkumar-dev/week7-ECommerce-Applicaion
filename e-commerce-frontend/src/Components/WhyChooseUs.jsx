const WhyChooseUs = () => {
  const features = [
    {
      title: "Fast Delivery",
      description:
        "Get your gaming gear delivered quickly and safely to your doorstep.",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 17h6m-6 0a2 2 0 104 0m-4 0H5V7h11l3 4v6h-2m-8 0h6"
          />
        </svg>
      ),
    },
    {
      title: "Secure Payments",
      description:
        "Your transactions are protected with modern encryption and security.",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 11c0-1.657 1.343-3 3-3s3 1.343 3 3v2a3 3 0 11-6 0v-2z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 11h14v8H5z"
          />
        </svg>
      ),
    },
    {
      title: "24/7 Support",
      description: "Need help? Our support team is available around the clock.",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M18 10c0 3.314-2.686 6-6 6s-6-2.686-6-6 2.686-6 6-6 6 2.686 6 6z"
          />
          <path strokeLinecap="round" strokeLinejoin="round" d="M22 22l-4-4" />
        </svg>
      ),
    },
    {
      title: "Premium Products",
      description: "Only high-quality gaming accessories from trusted brands.",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5L12 3z"
          />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-[#0F172A] py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="font-space text-3xl md:text-5xl font-bold text-white">
            Why Choose Us
          </h2>

          <p className="text-white/60 mt-4 max-w-2xl mx-auto">
            We bring gamers the best products, unbeatable service, and a
            seamless shopping experience.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="
                bg-white/3
                backdrop-blur-2xl
                border border-white/10
                rounded-2xl
                p-6
                hover:border-[#2563EB]
                hover:shadow-[0_0_30px_rgba(37,99,235,0.25)]
                transition-all
                duration-300
              "
            >
              <div className="w-14 h-14 rounded-xl bg-[#2563EB]/20 flex items-center justify-center text-[#2563EB] mb-5">
                {feature.icon}
              </div>

              <h3 className="text-white text-xl font-semibold font-space mb-3">
                {feature.title}
              </h3>

              <p className="text-white/60 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
