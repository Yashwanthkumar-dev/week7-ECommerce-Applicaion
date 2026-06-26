import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#0F172A] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo Section */}
          <div>
            <h2 className="font-space text-3xl font-bold text-white">
              Tech<span className="text-[#2563EB]">Cart</span>
            </h2>

            <p className="text-white/60 mt-4 leading-relaxed">
              Premium gaming accessories and high-performance gear built for
              gamers who never settle.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>

            <ul className="space-y-3 text-white/60">
              <li>
                <Link
                  to="/homepage"
                  className="hover:text-[#2563EB] transition"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/products"
                  className="hover:text-[#2563EB] transition"
                >
                  Products
                </Link>
              </li>

              <li>
                <Link to="/cart" className="hover:text-[#2563EB] transition">
                  Cart
                </Link>
              </li>

              <li>
                <Link to="/profile" className="hover:text-[#2563EB] transition">
                  Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>

            <ul className="space-y-3 text-white/60">
              <li className="hover:text-[#2563EB] transition cursor-pointer">
                Gaming Mice
              </li>

              <li className="hover:text-[#2563EB] transition cursor-pointer">
                Keyboards
              </li>

              <li className="hover:text-[#2563EB] transition cursor-pointer">
                Headsets
              </li>

              <li className="hover:text-[#2563EB] transition cursor-pointer">
                Monitors
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>

            <ul className="space-y-3 text-white/60">
              <li>support@techcart.com</li>
              <li>+91 1234 567890</li>
              <li> Tamil Nadu</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-10 pt-6 text-center text-white/50 text-sm">
          © {new Date().getFullYear()} TechCart. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
