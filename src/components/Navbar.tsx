import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Heart, Menu, X, User } from "lucide-react";
import { useStore } from "../store/useStore";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { wishlist } = useStore();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "New Drops", path: "/shop?filter=new" },
    { name: "Limited Edition", path: "/shop?filter=limited" },
    { name: "About", path: "/about" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "glass py-3 shadow-lg shadow-black/20"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="relative">
                <img
                  src="/src/components/logo/stock.png"
                  alt="StockX Logo"
                  style={{
                    height: "200px",
                    width: "200px",
                    borderRadius: "40%",
                    objectFit: "cover",
                  }}
                />
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative text-sm font-medium tracking-wide uppercase transition-colors duration-300 ${
                    location.pathname === link.path
                      ? "text-[#39ff14]"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {link.name}
                  {location.pathname === link.path && (
                    <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#39ff14] rounded-full" />
                  )}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="relative p-2 text-gray-400 hover:text-white transition-colors"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#39ff14] text-black text-[10px] font-bold rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* User */}
              <Link
                to="/login"
                className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 text-sm text-gray-400 hover:text-white hover:border-[#39ff14]/50 transition-all duration-300"
              >
                <User className="w-4 h-4" />
                <span>Sign In</span>
              </Link>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="lg:hidden p-2 text-white"
              >
                {isMobileOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          isMobileOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={() => setIsMobileOpen(false)}
        />
        <div className="absolute right-0 top-0 h-full w-80 glass border-l border-white/10 p-8 pt-24">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileOpen(false)}
                className={`text-lg font-medium transition-colors ${
                  location.pathname === link.path
                    ? "text-[#39ff14]"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}

            <Link
              to="/login"
              onClick={() => setIsMobileOpen(false)}
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-[#39ff14]/30 text-[#39ff14] text-sm font-medium hover:bg-[#39ff14]/10 transition-all mt-4 justify-center"
            >
              <User className="w-4 h-4" />
              Sign In / Register
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
