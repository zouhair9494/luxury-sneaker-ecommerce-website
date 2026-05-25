import { Link } from "react-router-dom";
import { Heart, ArrowRight, Trash2 } from "lucide-react";
import { useStore } from "../store/useStore";
import WhatsAppButton from "../components/WhatsAppButton";

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useStore();

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-xs font-bold tracking-[0.2em] text-[#39ff14] uppercase">
            Your Collection
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-white mt-2">
            My <span className="gradient-text">Wishlist</span>
          </h1>
          <p className="text-gray-500 mt-2">
            {wishlist.length} {wishlist.length === 1 ? "item" : "items"} saved
          </p>
        </div>

        {wishlist.length === 0 ? (
          <div className="text-center py-20">
            <Heart className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">
              Your wishlist is empty
            </h2>
            <p className="text-gray-500 mb-8">
              Start adding sneakers you love!
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#39ff14] text-black font-bold rounded-full hover:bg-[#2dd410] transition-colors"
            >
              Browse Collection
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlist.map((item) => (
              <div
                key={item.product.id}
                className="luxury-card rounded-2xl overflow-hidden bg-[#1a1a1a] border border-white/5"
              >
                <Link
                  to={`/product/${item.product.id}`}
                  className="block aspect-square overflow-hidden relative"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </Link>
                <div className="p-4">
                  <p className="text-xs text-gray-500 mb-1">
                    {item.product.brand}
                  </p>
                  <Link
                    to={`/product/${item.product.id}`}
                    className="block text-sm font-semibold text-white hover:text-[#39ff14] transition-colors line-clamp-1"
                  >
                    {item.product.name}
                  </Link>
                  <p className="text-lg font-bold text-white mt-1">
                    {item.product.price.toLocaleString("fr-FR")} DH
                  </p>
                  <div className="flex items-center gap-2 mt-3">
                    <WhatsAppButton
                      productName={item.product.name}
                      productPrice={item.product.price}
                      variant="card"
                    />
                    <button
                      onClick={() => removeFromWishlist(item.product.id)}
                      className="p-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-red-400 hover:border-red-400/30 transition-all ml-auto"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
