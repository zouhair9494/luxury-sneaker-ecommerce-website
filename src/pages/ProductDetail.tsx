import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, Heart, Truck, Shield, RefreshCw } from "lucide-react";
import { products } from "../data/products";
import { useStore } from "../store/useStore";
import WhatsAppButton from "../components/WhatsAppButton";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === Number(id));
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addToWishlist, isInWishlist } = useStore();

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] pt-28 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white">Product Not Found</h1>
          <Link to="/shop" className="text-[#39ff14] mt-4 inline-block">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const formatPrice = (price: number) => price.toLocaleString("fr-FR") + " DH";

  const relatedProducts = products
    .filter((p) => p.brand === product.brand && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-white transition-colors">
            Shop
          </Link>
          <span>/</span>
          <span className="text-white">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            <div className="aspect-square rounded-3xl overflow-hidden bg-white/[0.02] border border-white/5 mb-4">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === i
                      ? "border-[#39ff14]"
                      : "border-white/10 hover:border-white/30"
                  }`}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold tracking-[0.2em] text-[#39ff14] uppercase">
                {product.brand}
              </span>
              {product.isLimited && (
                <span className="px-2 py-0.5 bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-bold rounded-full">
                  LIMITED
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.round(product.rating)
                        ? "text-[#39ff14] fill-[#39ff14]"
                        : "text-gray-600"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-400">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold text-white">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-gray-500 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="px-2 py-0.5 bg-[#39ff14]/10 text-[#39ff14] text-xs font-bold rounded">
                    SAVE {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-400 leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Size Selection */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-white">
                  Select Size (UK)
                </span>
                <button className="text-xs text-gray-500 hover:text-[#39ff14] transition-colors">
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-14 h-14 rounded-xl font-medium text-sm transition-all ${
                      selectedSize === size
                        ? "bg-[#39ff14] text-black border-[#39ff14] shadow-lg shadow-[#39ff14]/20"
                        : "bg-white/5 border border-white/10 text-white hover:border-white/30"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* WhatsApp Order */}
            <div className="mb-6">
              <p className="text-xs text-gray-500 mb-2">Order instantly via WhatsApp:</p>
              <WhatsAppButton
                productName={product.name}
                productPrice={product.price}
                selectedSize={selectedSize ? selectedSize.toString() : undefined}
                variant="detail"
              />
            </div>

            {/* Wishlist */}
            <div className="mb-8">
              <button
                onClick={() => addToWishlist(product)}
                className={`px-6 py-4 rounded-full font-semibold border transition-all flex items-center justify-center gap-2 ${
                  isWishlisted
                    ? "bg-[#39ff14]/10 border-[#39ff14]/30 text-[#39ff14]"
                    : "bg-white/5 border-white/10 text-white hover:border-[#39ff14]/30"
                }`}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? "fill-[#39ff14]" : ""}`} />
                {isWishlisted ? "Saved" : "Wishlist"}
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 p-6 rounded-2xl bg-white/[0.02] border border-white/5">
              {[
                { icon: Truck, label: "Free Shipping" },
                { icon: Shield, label: "Authentic" },
                { icon: RefreshCw, label: "Easy Returns" },
              ].map((feature) => (
                <div key={feature.label} className="flex flex-col items-center gap-2 text-center">
                  <feature.icon className="w-5 h-5 text-[#39ff14]" />
                  <span className="text-xs text-gray-500">{feature.label}</span>
                </div>
              ))}
            </div>

            {/* SKU */}
            <p className="text-xs text-gray-600 mt-4">
              SKU: {product.sku} • Released: {product.releaseDate}
            </p>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl font-bold text-white mb-8">
              More from <span className="gradient-text">{product.brand}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <Link
                  key={p.id}
                  to={`/product/${p.id}`}
                  className="group luxury-card rounded-2xl overflow-hidden bg-[#1a1a1a] border border-white/5"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-gray-500 mb-1">{p.brand}</p>
                    <p className="text-sm font-semibold text-white group-hover:text-[#39ff14] transition-colors line-clamp-1">
                      {p.name}
                    </p>
                    <p className="text-sm font-bold text-white mt-1">
                      {formatPrice(p.price)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
