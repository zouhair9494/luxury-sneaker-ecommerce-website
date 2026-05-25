import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, MessageCircle } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your message! We'll get back to you within 24 hours.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+212 6 00 00 00 00", "+212 5 00 00 00 00"],
    },
    {
      icon: Mail,
      title: "Email",
      details: ["support@stockx.ma", "orders@stockx.ma"],
    },
    {
      icon: MapPin,
      title: "Location",
      details: ["Casablanca, Maroc", "Premium Sneaker Hub"],
    },
    {
      icon: Clock,
      title: "Hours",
      details: ["Mon - Sat: 10AM - 8PM", "Sun: 11AM - 6PM"],
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-[#39ff14] uppercase">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-white mt-2">
            Contact <span className="gradient-text">Us</span>
          </h1>
          <p className="text-gray-500 mt-4 max-w-lg mx-auto">
            Have questions about our sneakers? We're here to help you find your
            perfect pair.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Info Cards */}
          {contactInfo.map((info) => (
            <div
              key={info.title}
              className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 text-center hover:border-[#39ff14]/20 transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#39ff14]/10 flex items-center justify-center mx-auto mb-4">
                <info.icon className="w-6 h-6 text-[#39ff14]" />
              </div>
              <h3 className="text-white font-semibold mb-2">{info.title}</h3>
              {info.details.map((d, i) => (
                <p key={i} className="text-gray-400 text-sm">
                  {d}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5">
              <h2 className="text-xl font-bold text-white mb-6">
                Send us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">
                      Name
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 outline-none focus:border-[#39ff14]/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 outline-none focus:border-[#39ff14]/50 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 outline-none focus:border-[#39ff14]/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 outline-none focus:border-[#39ff14]/50 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3 bg-[#39ff14] text-black font-bold rounded-full hover:bg-[#2dd410] transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            </div>
          </div>

          {/* WhatsApp CTA */}
          <div className="flex flex-col justify-center">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-[#111] to-[#1a1a1a] border border-white/5 text-center">
              <MessageCircle className="w-16 h-16 text-[#25D366] mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-4">
                Quick Order via WhatsApp
              </h2>
              <p className="text-gray-400 mb-6">
                Prefer instant messaging? Order your favorite sneakers directly
                through WhatsApp for a faster checkout experience.
              </p>
              <a
                href="https://wa.me/212600000000?text=Bonjour%2C+je+suis+int%C3%A9ress%C3%A9+par+les+sneakers+STOCK+X"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#25D366] text-white font-bold rounded-full hover:bg-[#20bd5a] transition-all hover:scale-105"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
