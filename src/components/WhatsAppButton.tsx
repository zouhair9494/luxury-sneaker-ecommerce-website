import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  productName: string;
  productPrice: number;
  selectedSize?: string;
  variant?: "card" | "detail" | "floating";
}

export default function WhatsAppButton({
  productName,
  productPrice,
  selectedSize,
  variant = "card",
}: WhatsAppButtonProps) {
  const phoneNumber = "212600000000"; // Replace with actual Moroccan WhatsApp number (with country code 212)

  const formatPrice = (price: number) => {
    return price.toLocaleString("fr-FR") + " DH";
  };

  const getMessage = () => {
    let message = `Bonjour, je souhaite commander cette sneaker: ${productName}`;
    if (selectedSize) {
      message += `, Pointure ${selectedSize}`;
    }
    message += `.\nPrix: ${formatPrice(productPrice)}`;
    return encodeURIComponent(message);
  };

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${getMessage()}`;

  if (variant === "floating") {
    return null; // Rendered separately
  }

  const baseClasses =
    "inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-medium rounded-full transition-all duration-300 hover:scale-105 active:scale-95";

  if (variant === "card") {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClasses} px-3 py-1.5 text-xs`}
      >
        <MessageCircle className="w-3.5 h-3.5" />
        Order via WhatsApp
      </a>
    );
  }

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseClasses} px-6 py-3 text-sm font-semibold justify-center w-full sm:w-auto`}
    >
      <MessageCircle className="w-5 h-5" />
      Order via WhatsApp
    </a>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/212600000000?text=Bonjour%2C+je+suis+int%C3%A9ress%C3%A9+par+les+sneakers+STOCK+X"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg shadow-[#25D366]/30 wp-pulse hover:scale-110 transition-transform"
    >
      <MessageCircle className="w-7 h-7 text-white" />
    </a>
  );
}
