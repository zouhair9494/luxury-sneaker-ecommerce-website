import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import { products } from "../data/products";
import { useStore } from "../store/useStore";
import ProductCard from "../components/ProductCard";

const brands = [
  "All",
  "Nike",
  "Adidas",
  "Jordan",
  "Balenciaga",
  "Off-White",
  "Prada",
  "Louis Vuitton",
  "Gucci",
  "Dior",
  "New Balance",
  "Asics",
  "Fear of God",
];
const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
];

export default function Shop() {
  const [searchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const { selectedBrand, setSelectedBrand, sortBy, setSortBy } = useStore();

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (selectedBrand !== "All") {
      filtered = filtered.filter((p) => p.brand === selectedBrand);
    }

    const filterParam = searchParams.get("filter");
    if (filterParam === "new") filtered = filtered.filter((p) => p.isNew);
    if (filterParam === "limited") filtered = filtered.filter((p) => p.isLimited);

    switch (sortBy) {
      case "newest":
        filtered.sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime());
        break;
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
    }

    return filtered;
  }, [selectedBrand, sortBy, searchParams]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <span className="text-xs font-bold tracking-[0.2em] text-[#39ff14] uppercase">
            Browse Collection
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-white mt-2">
            All <span className="gradient-text">Sneakers</span>
          </h1>
          <p className="text-gray-500 mt-2">
            {filteredProducts.length} products found
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 mb-8">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-3 bg-white/5 border border-white/10 rounded-full text-white outline-none focus:border-[#39ff14]/50 transition-colors cursor-pointer"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-[#1a1a1a]">
                {opt.label}
              </option>
            ))}
          </select>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="sm:hidden flex items-center gap-2 px-4 py-3 bg-white/5 border border-white/10 rounded-full text-white"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar - Brand Only */}
          <div
            className={`w-64 flex-shrink-0 transition-all ${
              showFilters
                ? "fixed inset-0 z-40 bg-[#0a0a0a] p-6 overflow-y-auto"
                : "hidden sm:block"
            }`}
          >
            {showFilters && (
              <button
                onClick={() => setShowFilters(false)}
                className="absolute top-4 right-4 p-2 text-white"
              >
                <X className="w-6 h-6" />
              </button>
            )}

            <div className="space-y-8">
              {/* Brands */}
              <div>
                <h3 className="text-white font-semibold mb-4">Brand</h3>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {brands.map((brand) => (
                    <button
                      key={brand}
                      onClick={() => setSelectedBrand(brand)}
                      className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                        selectedBrand === brand
                          ? "bg-[#39ff14]/10 text-[#39ff14] border border-[#39ff14]/20"
                          : "text-gray-400 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reset */}
              <button
                onClick={() => {
                  setSelectedBrand("All");
                  setSortBy("featured");
                }}
                className="w-full py-2.5 border border-white/10 rounded-full text-sm text-gray-400 hover:text-white hover:border-white/30 transition-all"
              >
                Reset Filters
              </button>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-400 text-lg">No products found matching your criteria.</p>
                <button
                  onClick={() => {
                    setSelectedBrand("All");
                  }}
                  className="mt-4 text-[#39ff14] hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
