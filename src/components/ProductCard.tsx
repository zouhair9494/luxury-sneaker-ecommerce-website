import { Link } from "react-router-dom";
import { Heart, Star } from "lucide-react";
import { Product } from "../data/products";
import { useStore } from "../store/useStore";
import WhatsAppButton from "./WhatsAppButton";

interface ProductCardProps {
  product: Product;
  featured?: boolean;
}

export default function ProductCard({ product, featured = false }: ProductCardProps) {
  const { addToWishlist, isInWishlist } = useStore();
  const isWishlisted = isInWishlist(product.id);

  const formatPrice = (price: number) => {
    return price.toLocaleString("fr-FR") + " DH";
  };

  return (
    <div
      className={`group luxury-card rounded-2xl overflow-hidden bg-[#1a1a1a] border border-white/5 ${
        featured ? "md:col-span-2 md:row-span-2" : ""
      }`}
    >
      {/* Image */}
      <Link to={`/product/${product.id}`} className="relative block overflow-hidden aspect-square">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="px-2.5 py-1 bg-[#39ff14] text-black text-[10px] font-bold rounded-full tracking-wider uppercase">
              New Drop
            </span>
          )}
          {product.isLimited && (
            <span className="px-2.5 py-1 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-[10px] font-bold rounded-full tracking-wider uppercase">
              Limited
            </span>
          )}
          {product.originalPrice && (
            <span className="px-2.5 py-1 bg-red-500/90 text-white text-[10px] font-bold rounded-full tracking-wider uppercase">
              -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
            </span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            addToWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-300 ${
            isWishlisted
              ? "bg-[#39ff14] text-black"
              : "bg-black/50 text-white hover:bg-black/70"
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? "fill-black" : ""}`} />
        </button>

        {/* Quick actions overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
          <div className="flex items-center gap-2">
            <Link
              to={`/product/${product.id}`}
              className="flex-1 py-2.5 bg-white text-black text-sm font-semibold rounded-full text-center hover:bg-[#39ff14] transition-colors"
            >
              View Details
            </Link>
            <WhatsAppButton
              productName={product.name}
              productPrice={product.price}
              variant="card"
            />
          </div>
        </div>
      </Link>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs text-gray-500 font-medium tracking-wider uppercase mb-1">
          {product.brand}
        </p>
        <Link
          to={`/product/${product.id}`}
          className="block text-sm font-semibold text-white hover:text-[#39ff14] transition-colors line-clamp-1"
        >
          {product.name}
        </Link>

        <div className="flex items-center gap-1 mt-1.5">
          <Star className="w-3.5 h-3.5 text-[#39ff14] fill-[#39ff14]" />
          <span className="text-xs text-gray-400">
            {product.rating} ({product.reviews})
          </span>
        </div>

        <div className="flex items-center gap-2 mt-2">
          <span className="text-lg font-bold text-white">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
