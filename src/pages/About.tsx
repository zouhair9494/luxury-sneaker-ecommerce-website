import { Link } from "react-router-dom";
import { Shield, Award, Users, Globe, ArrowRight } from "lucide-react";

export default function About() {
  const stats = [
    { number: "50K+", label: "Happy Customers" },
    { number: "200+", label: "Brands" },
    { number: "15K+", label: "Products Sold" },
    { number: "24/7", label: "Support" },
  ];

  const values = [
    {
      icon: Shield,
      title: "100% Authenticity",
      description:
        "Every pair goes through our rigorous authentication process by expert verifiers before reaching you.",
    },
    {
      icon: Award,
      title: "Premium Quality",
      description:
        "We only curate the finest sneakers from the world's most prestigious brands and collections.",
    },
    {
      icon: Users,
      title: "Community First",
      description:
        "Built by sneakerheads, for sneakerheads. We understand the culture and passion behind every pair.",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description:
        "We source the rarest sneakers from around the globe and deliver them to your doorstep.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold tracking-[0.2em] text-[#39ff14] uppercase">
            Our Story
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mt-4 mb-6">
            About <span className="gradient-text">STOCK X</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Born from a passion for sneakers and a vision for luxury, STOCK X is
            India's premier destination for authentic, limited-edition, and
            exclusive sneakers from the world's most coveted brands.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 text-center hover:border-[#39ff14]/20 transition-all"
            >
              <p className="text-3xl sm:text-4xl font-black text-white mb-1">
                {stat.number}
              </p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-center">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-[#39ff14] uppercase">
              Our Mission
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-6">
              Redefining Sneaker{" "}
              <span className="gradient-text">Luxury</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-4">
              At STOCK X, we believe that sneakers are more than just footwear —
              they're a form of self-expression, art, and culture. Our mission
              is to provide sneaker enthusiasts with access to the most
              exclusive, authentic, and premium sneakers in the world.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              We partner directly with brands and authorized retailers to ensure
              every pair that reaches you is 100% authentic. Our team of expert
              authenticators meticulously inspects every detail — from stitching
              to materials to packaging.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#39ff14] text-black font-bold rounded-full hover:bg-[#2dd410] transition-colors"
            >
              Explore Collection
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-[#1a1a1a] to-[#111] border border-white/5">
              <img
                src="https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&q=80"
                alt="Sneaker showcase"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 p-6 rounded-2xl glass border border-white/10">
              <p className="text-sm text-gray-400">Trusted by</p>
              <p className="text-2xl font-bold text-white">50,000+</p>
              <p className="text-sm text-[#39ff14]">sneaker enthusiasts</p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-[0.2em] text-[#39ff14] uppercase">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
              The <span className="gradient-text">STOCK X</span> Difference
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-[#39ff14]/20 transition-all text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#39ff14]/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-6 h-6 text-[#39ff14]" />
                </div>
                <h3 className="text-white font-semibold mb-2">{value.title}</h3>
                <p className="text-gray-500 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center p-12 rounded-3xl bg-gradient-to-r from-[#111] via-[#1a1a1a] to-[#111] border border-white/5">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Join the Elite Sneaker Community
          </h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">
            Be the first to know about exclusive drops, limited editions, and
            special offers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full sm:flex-1 px-5 py-3 bg-white/5 border border-white/10 rounded-full text-white placeholder-gray-500 outline-none focus:border-[#39ff14]/50 transition-colors"
            />
            <button className="w-full sm:w-auto px-6 py-3 bg-[#39ff14] text-black font-bold rounded-full hover:bg-[#2dd410] transition-colors whitespace-nowrap">
              Join Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
