import { Link } from "react-router-dom";
import { MessageCircle, ArrowLeft } from "lucide-react";

export default function Checkout() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-28 pb-20 flex items-center justify-center">
      <div className="max-w-lg w-full mx-auto px-4 text-center">
        <div className="p-10 rounded-3xl bg-white/[0.02] border border-white/5">
          <div className="w-20 h-20 rounded-full bg-[#25D366]/10 flex items-center justify-center mx-auto mb-6">
            <MessageCircle className="w-10 h-10 text-[#25D366]" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-4">
            Order via WhatsApp
          </h1>
          <p className="text-gray-400 mb-8 leading-relaxed">
            We've streamlined the ordering process. Simply browse our collection,
            find the sneakers you love, and click the WhatsApp button on any
            product to place your order instantly.
          </p>

          <div className="space-y-4">
            <a
              href="https://wa.me/212600000000?text=Bonjour%2C+je+souhaite+commander+des+sneakers+chez+STOCK+X"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-4 bg-[#25D366] text-white font-bold rounded-full hover:bg-[#20bd5a] transition-colors"
            >
              <MessageCircle className="w-5 h-5 inline-block mr-2" />
              Chat on WhatsApp
            </a>
            <Link
              to="/shop"
              className="block w-full py-4 border border-white/10 text-white font-semibold rounded-full hover:border-white/30 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 inline-block mr-2" />
              Browse Collection
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
