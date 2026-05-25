import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// Simple SVG social icons since lucide-react doesn't have brand icons
const Instagram = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
const Twitter = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);
const Youtube = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29.94 29.94 0 0 0 1 11.75a29.94 29.94 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29.94 29.94 0 0 0 .46-5.25 29.94 29.94 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for subscribing to STOCK X newsletter!");
    setEmail("");
  };

  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-1 mb-4">
              <span className="text-2xl font-black font-montserrat tracking-tighter text-white">
                STOCK
              </span>
              <span className="text-2xl font-black font-montserrat tracking-tighter text-[#39ff14] neon-text">
                X
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
              The world's most exclusive luxury sneaker marketplace. Discover
              limited edition sneakers, rare drops, and premium footwear from
              the most coveted brands.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#39ff14] hover:border-[#39ff14]/30 transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#39ff14] hover:border-[#39ff14]/30 transition-all"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#39ff14] hover:border-[#39ff14]/30 transition-all"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Shop</h3>
            <ul className="space-y-3">
              {["New Drops", "Limited Edition", "Trending", "All Sneakers", "By Brand"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      to="/shop"
                      className="text-gray-500 text-sm hover:text-[#39ff14] transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-3">
              {[
                "Contact Us",
                "FAQs",
                "Shipping Info",
                "Returns & Exchanges",
                "Size Guide",
              ].map((item) => (
                <li key={item}>
                  <Link
                    to="/contact"
                    className="text-gray-500 text-sm hover:text-[#39ff14] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {[
                "About Us",
                "Careers",
                "Press",
                "Privacy Policy",
                "Terms of Service",
              ].map((item) => (
                <li key={item}>
                  <Link
                    to="/about"
                    className="text-gray-500 text-sm hover:text-[#39ff14] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-16 p-8 rounded-2xl bg-white/[0.02] border border-white/5">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white">
                Join the <span className="text-[#39ff14]">Exclusive</span> Club
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                Get early access to limited drops and exclusive offers.
              </p>
            </div>
            <form
              onSubmit={handleSubscribe}
              className="flex items-center gap-3 w-full md:w-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="px-5 py-3 bg-white/5 border border-white/10 rounded-full text-white placeholder-gray-500 outline-none focus:border-[#39ff14]/50 transition-colors w-full md:w-72"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#39ff14] text-black font-semibold rounded-full hover:bg-[#2dd410] transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                Subscribe
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">
            &copy; 2026 STOCK X. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-gray-600 text-sm">Secured by</span>
            <div className="flex items-center gap-3">
              <div className="px-3 py-1 rounded bg-white/5 border border-white/10 text-xs text-gray-400">
                SSL
              </div>
              <div className="px-3 py-1 rounded bg-white/5 border border-white/10 text-xs text-gray-400">
                256-bit
              </div>
              <div className="px-3 py-1 rounded bg-white/5 border border-white/10 text-xs text-gray-400">
                PCI DSS
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
