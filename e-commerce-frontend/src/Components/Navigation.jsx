import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const navLinks = [
  { name: "Home", path: "/homepage" },
  { name: "Products", path: "/products" },
  { name: "Orders", path: "/orders" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  // ✅ REAL CART FROM CONTEXT
  const { cart, clearCart } = useCart();

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // 🔥 REAL login state — localStorage la user irundha mattum logged in
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const isLoggedIn = !!user;

  // login/logout vera tab la nadandha kooda navbar sync aaganum
  useEffect(() => {
    const syncUser = () => {
      const saved = localStorage.getItem("user");
      setUser(saved ? JSON.parse(saved) : null);
    };
    window.addEventListener("storage", syncUser);
    return () => window.removeEventListener("storage", syncUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    clearCart();
    setUser(null);
    setIsOpen(false);
    navigate("/");
  };

  const desktopLinkClass = ({ isActive }) =>
    `font-space text-sm font-medium transition-all duration-300 ${
      isActive ? "text-[#2563EB]" : "text-white/70 hover:text-white"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `font-space text-sm font-medium py-3 px-3 rounded-lg transition-all duration-300 ${
      isActive
        ? "bg-white/5 text-[#2563EB]"
        : "text-white/70 hover:bg-white/5 hover:text-white"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-[#0F172A]/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">

          {/* LOGO */}
          <NavLink
            to="/homepage"
            className="font-space text-2xl font-bold text-white"
          >
            Tech<span className="text-[#2563EB]">Cart</span>
          </NavLink>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={desktopLinkClass}
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* RIGHT SIDE DESKTOP */}
          <div className="hidden md:flex items-center gap-5">

            {/* CART */}
            <NavLink
              to="/cart"
              className="relative text-white/70 hover:text-white transition"
            >
              <svg
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
              </svg>

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#2563EB] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </NavLink>

            {/* PROFILE */}
            <NavLink
              to={isLoggedIn ? "/profile" : "/login"}
              className="flex items-center gap-2 text-white/70 hover:text-white transition"
            >
              <svg
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>

              <span className="font-space text-sm">
                {isLoggedIn ? "Profile" : "Login"}
              </span>
            </NavLink>

            {/* LOGOUT — login pannirundha mattum kaatu */}
            {isLoggedIn && (
              <button
                onClick={handleLogout}
                className="font-space text-sm text-white/70 hover:text-red-400 transition"
              >
                Logout
              </button>
            )}
          </div>

          {/* MOBILE RIGHT */}
          <div className="flex md:hidden items-center gap-4">

            {/* CART MOBILE */}
            <NavLink to="/cart" className="relative text-white/70">
              <svg
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
              </svg>

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#2563EB] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </NavLink>

            {/* HAMBURGER */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white"
            >
              {isOpen ? "✖" : "☰"}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pb-5 pt-3 border-t border-white/10 flex flex-col gap-2">

          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={mobileLinkClass}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}

          <NavLink
            to={isLoggedIn ? "/profile" : "/login"}
            className={mobileLinkClass}
            onClick={() => setIsOpen(false)}
          >
            {isLoggedIn ? "Profile" : "Login"}
          </NavLink>

          {isLoggedIn && (
            <button
              onClick={handleLogout}
              className="font-space text-sm py-3 px-3 rounded-lg text-left text-white/70 hover:bg-white/5 hover:text-red-400 transition"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;