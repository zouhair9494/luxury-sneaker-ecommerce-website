import { Link } from "react-router-dom";
import { ArrowRight, Star, ChevronRight, Shield, Truck, RefreshCw, Award } from "lucide-react";
import { products, testimonials } from "../data/products";
import ProductCard from "../components/ProductCard";
import { useState, useEffect } from "react";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroSlides = [
    {
      title: "THE FUTURE",
      subtitle: "OF LUXURY SNEAKERS",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1600&q=90",
      accent: "LIMITED EDITION",
    },
    {
      title: "ELEVATE YOUR",
      subtitle: "SNEAKER GAME",
      image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=1600&q=90",
      accent: "PREMIUM COLLECTION",
    },
    {
      title: "RARE FINDS.",
      subtitle: "AUTHENTIC STYLE.",
      image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1600&q=90",
      accent: "100% AUTHENTIC",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const trendingProducts = products.filter((p) => p.isTrending).slice(0, 4);
  const limitedProducts = products.filter((p) => p.isLimited).slice(0, 4);
  const newProducts = products.filter((p) => p.isNew).slice(0, 4);

  return (
    <div className="bg-[#0a0a0a]">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] overflow-hidden">
        {/* Background slides */}
        {heroSlides.map((slide, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              i === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.image}
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
          </div>
        ))}

        {/* Floating particles effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#39ff14]/5 rounded-full blur-3xl float" />
          <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-white/5 rounded-full blur-3xl float" style={{ animationDelay: "2s" }} />
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl">
              <span className="inline-block px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-xs font-semibold tracking-[0.2em] text-[#39ff14] mb-6">
                {heroSlides[currentSlide].accent}
              </span>
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black font-montserrat leading-none tracking-tighter text-white mb-4">
                {heroSlides[currentSlide].title}
                <br />
                <span className="gradient-text">
                  {heroSlides[currentSlide].subtitle}
                </span>
              </h1>
              <p className="text-gray-400 text-lg max-w-lg mb-8">
                Discover the world's most exclusive sneakers. Authentic,
                limited, and delivered to your doorstep.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#39ff14] text-black font-bold rounded-full hover:bg-[#2dd410] transition-all hover:scale-105 group"
                >
                  Shop Collection
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/shop?filter=limited"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/10 text-white font-bold rounded-full hover:bg-white/10 hover:border-[#39ff14]/30 transition-all"
                >
                  Limited Edition
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`transition-all duration-300 rounded-full ${
                i === currentSlide
                  ? "w-8 h-2 bg-[#39ff14]"
                  : "w-2 h-2 bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <ChevronRight className="w-6 h-6 text-white/40 rotate-90" />
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-8 border-y border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Shield, text: "100% Authentic Guaranteed" },
              { icon: Truck, text: "Free Express Shipping" },
              { icon: RefreshCw, text: "7-Day Easy Returns" },
              { icon: Award, text: "Premium Quality" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3 justify-center">
                <item.icon className="w-5 h-5 text-[#39ff14]" />
                <span className="text-sm text-gray-400 font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-[#39ff14] uppercase">
                Hot Right Now
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
                Trending <span className="gradient-text">Sneakers</span>
              </h2>
            </div>
            <Link
              to="/shop"
              className="hidden sm:flex items-center gap-1 text-sm text-gray-400 hover:text-[#39ff14] transition-colors"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Limited Edition Banner */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-[#0a0a0a] to-black" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#39ff14]/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#39ff14]/30 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 rounded-full bg-[#39ff14]/10 border border-[#39ff14]/20 text-xs font-bold tracking-[0.2em] text-[#39ff14] mb-4">
              EXCLUSIVE
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white">
              Limited <span className="gradient-text">Edition</span> Drops
            </h2>
            <p className="text-gray-500 mt-4 max-w-lg mx-auto">
              Once they're gone, they're gone forever. Secure your pair before
              it's too late.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {limitedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* New Drops */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-[#39ff14] uppercase">
                Fresh Arrivals
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
                New <span className="gradient-text">Drops</span>
              </h2>
            </div>
            <Link
              to="/shop?filter=new"
              className="hidden sm:flex items-center gap-1 text-sm text-gray-400 hover:text-[#39ff14] transition-colors"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-[0.2em] text-[#39ff14] uppercase">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
              What Our <span className="gradient-text">Customers</span> Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#39ff14] fill-[#39ff14]" />
                  ))}
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#39ff14]/20 to-[#39ff14]/5 flex items-center justify-center text-sm font-bold text-[#39ff14]">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-gray-500 text-xs">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Gallery */}
      <section className="py-20 bg-white/[0.01] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-[0.2em] text-gray-500 uppercase">
              Follow Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
              @STOCK<span className="gradient-text">X</span>
            </h2>
            <p className="text-gray-500 mt-2">Tag your sneakers with #STOCKX for a feature</p>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="aspect-square rounded-xl overflow-hidden bg-white/5 border border-white/5 group cursor-pointer relative"
              >
                <img
                  src={`https://images.unsplash.com/photo-${
                    1542291026 + i * 100
                  }?w=400&q=80`}
                  alt=""
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-xs font-medium">
                    @sneakerhead
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative p-12 md:p-20 rounded-3xl overflow-hidden bg-gradient-to-r from-[#111] via-[#1a1a1a] to-[#111] border border-white/5">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#39ff14]/10 rounded-full blur-3xl" />
            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4">
                Ready to Level Up Your{" "}
                <span className="gradient-text">Sneaker Game</span>?
              </h2>
              <p className="text-gray-400 mb-8">
                Join thousands of sneaker enthusiasts who trust STOCK X for the
                most exclusive drops and authentic kicks.
              </p>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#39ff14] text-black font-bold rounded-full hover:bg-[#2dd410] transition-all hover:scale-105 group"
              >
                Start Shopping
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
