import { useState } from "react";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  TrendingUp,
  DollarSign,
  Star,
  Settings,
  LogOut,
  Plus,
  Edit,
  Trash2,
  Search,
  BarChart3,
} from "lucide-react";
import { products } from "../data/products";

type AdminTab = "dashboard" | "products" | "orders" | "customers" | "analytics";

export default function Admin() {
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] pt-28 flex items-center justify-center">
        <div className="max-w-md w-full mx-auto px-4">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-[#39ff14]/10 flex items-center justify-center mx-auto mb-4">
              <LayoutDashboard className="w-8 h-8 text-[#39ff14]" />
            </div>
            <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-gray-500 mt-1">Sign in to manage your store</p>
          </div>
          <form
            onSubmit={handleLogin}
            className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 space-y-4"
          >
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={loginForm.email}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, email: e.target.value })
                }
                placeholder="admin@stockx.com"
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 outline-none focus:border-[#39ff14]/50 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={loginForm.password}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, password: e.target.value })
                }
                placeholder="••••••••"
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 outline-none focus:border-[#39ff14]/50 transition-colors"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-[#39ff14] text-black font-bold rounded-full hover:bg-[#2dd410] transition-colors"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  const sidebarLinks = [
    { id: "dashboard" as AdminTab, icon: LayoutDashboard, label: "Dashboard" },
    { id: "products" as AdminTab, icon: Package, label: "Products" },
    { id: "orders" as AdminTab, icon: ShoppingBag, label: "Orders" },
    { id: "customers" as AdminTab, icon: Users, label: "Customers" },
    { id: "analytics" as AdminTab, icon: BarChart3, label: "Analytics" },
  ];

  const stats = [
    {
      icon: DollarSign,
      label: "Total Revenue",
      value: "248 900 DH",
      change: "+12.5%",
      positive: true,
    },
    {
      icon: ShoppingBag,
      label: "Total Orders",
      value: "1,234",
      change: "+8.2%",
      positive: true,
    },
    {
      icon: Users,
      label: "Customers",
      value: "5,678",
      change: "+22.4%",
      positive: true,
    },
    {
      icon: TrendingUp,
      label: "Conversion",
      value: "3.24%",
      change: "-0.8%",
      positive: false,
    },
  ];

  const recentOrders = [
    { id: "#STK-001", customer: "Youssef El Amrani", product: "Nike Air Max 97", total: "1 890 DH", status: "Delivered" },
    { id: "#STK-002", customer: "Fatima Benali", product: "Yeezy Boost 350", total: "2 490 DH", status: "Processing" },
    { id: "#STK-003", customer: "Omar Khattabi", product: "Jordan 1 Retro", total: "1 990 DH", status: "Shipped" },
    { id: "#STK-004", customer: "Amina Ouazzani", product: "Balenciaga Triple S", total: "8 990 DH", status: "Pending" },
    { id: "#STK-005", customer: "Karim Tazi", product: "LV Trainer", total: "11 990 DH", status: "Processing" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex">
      {/* Sidebar */}
      <div className="w-72 bg-[#111] border-r border-white/5 min-h-screen p-6 hidden lg:flex flex-col">
        <div className="flex items-center gap-2 mb-10">
          <span className="text-xl font-black font-montserrat tracking-tighter text-white">
            STOCK
          </span>
          <span className="text-xl font-black font-montserrat tracking-tighter text-[#39ff14]">
            X
          </span>
          <span className="text-xs text-gray-500 ml-2">Admin</span>
        </div>

        <nav className="flex-1 space-y-1">
          {sidebarLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setActiveTab(link.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
                activeTab === link.id
                  ? "bg-[#39ff14]/10 text-[#39ff14] border border-[#39ff14]/20"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <link.icon className="w-5 h-5" />
              {link.label}
            </button>
          ))}
        </nav>

        <div className="space-y-2 pt-6 border-t border-white/5">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all">
            <Settings className="w-5 h-5" />
            Settings
          </button>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-all"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-white">
                {activeTab === "dashboard" && "Dashboard"}
                {activeTab === "products" && "Products"}
                {activeTab === "orders" && "Orders"}
                {activeTab === "customers" && "Customers"}
                {activeTab === "analytics" && "Analytics"}
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                Welcome back, Admin
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-white placeholder-gray-500 outline-none focus:border-[#39ff14]/50 w-64"
                />
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#39ff14]/20 to-[#39ff14]/5 flex items-center justify-center text-sm font-bold text-[#39ff14]">
                A
              </div>
            </div>
          </div>

          {/* Dashboard Content */}
          {activeTab === "dashboard" && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-6 rounded-2xl bg-white/[0.02] border border-white/5"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-[#39ff14]/10 flex items-center justify-center">
                        <stat.icon className="w-6 h-6 text-[#39ff14]" />
                      </div>
                      <span
                        className={`text-xs font-semibold ${
                          stat.positive ? "text-green-400" : "text-red-400"
                        }`}
                      >
                        {stat.change}
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-white">
                      {stat.value}
                    </p>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Orders */}
                <div className="lg:col-span-2 p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold text-white">
                      Recent Orders
                    </h2>
                    <button className="text-sm text-[#39ff14] hover:underline">
                      View All
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-white/5">
                          {["Order ID", "Customer", "Product", "Total", "Status"].map(
                            (h) => (
                              <th
                                key={h}
                                className="text-left text-xs text-gray-500 font-medium py-3"
                              >
                                {h}
                              </th>
                            )
                          )}
                        </tr>
                      </thead>
                      <tbody>
                        {recentOrders.map((order) => (
                          <tr
                            key={order.id}
                            className="border-b border-white/5"
                          >
                            <td className="py-3 text-sm text-white font-mono">
                              {order.id}
                            </td>
                            <td className="py-3 text-sm text-gray-400">
                              {order.customer}
                            </td>
                            <td className="py-3 text-sm text-gray-400">
                              {order.product}
                            </td>
                            <td className="py-3 text-sm text-white font-semibold">
                              {order.total}
                            </td>
                            <td className="py-3">
                              <span
                                className={`px-2 py-1 rounded-full text-[10px] font-semibold ${
                                  order.status === "Delivered"
                                    ? "bg-green-500/10 text-green-400"
                                    : order.status === "Processing"
                                    ? "bg-blue-500/10 text-blue-400"
                                    : order.status === "Shipped"
                                    ? "bg-yellow-500/10 text-yellow-400"
                                    : "bg-gray-500/10 text-gray-400"
                                }`}
                              >
                                {order.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Top Products */}
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                  <h2 className="text-lg font-bold text-white mb-6">
                    Top Products
                  </h2>
                  <div className="space-y-4">
                    {products.slice(0, 5).map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center gap-3"
                      >
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-white truncate">
                            {product.name}
                          </p>
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 text-[#39ff14] fill-[#39ff14]" />
                            <span className="text-xs text-gray-500">
                              {product.rating}
                            </span>
                          </div>
                        </div>
                        <span className="text-sm font-semibold text-[#39ff14]">
                          {product.price.toLocaleString("fr-FR")} DH
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Products Tab */}
          {activeTab === "products" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <p className="text-gray-400">{products.length} total products</p>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#39ff14] text-black font-semibold rounded-full hover:bg-[#2dd410] transition-colors text-sm">
                  <Plus className="w-4 h-4" />
                  Add Product
                </button>
              </div>
              <div className="rounded-2xl bg-white/[0.02] border border-white/5 overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5">
                      {["Product", "Brand", "Price", "Stock", "Rating", "Actions"].map(
                        (h) => (
                          <th
                            key={h}
                            className="text-left text-xs text-gray-500 font-medium p-4"
                          >
                            {h}
                          </th>
                        )
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id} className="border-b border-white/5 hover:bg-white/[0.01]">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-10 h-10 rounded-lg object-cover"
                            />
                            <span className="text-sm text-white">
                              {product.name}
                            </span>
                          </div>
                        </td>
                        <td className="p-4 text-sm text-gray-400">
                          {product.brand}
                        </td>
                        <td className="p-4 text-sm text-white font-semibold">
                          {product.price.toLocaleString("fr-FR")} DH
                        </td>
                        <td className="p-4">
                          <span
                            className={`px-2 py-1 rounded-full text-[10px] font-semibold ${
                              product.inStock
                                ? "bg-green-500/10 text-green-400"
                                : "bg-red-500/10 text-red-400"
                            }`}
                          >
                            {product.inStock ? "In Stock" : "Sold Out"}
                          </span>
                        </td>
                        <td className="p-4 text-sm text-gray-400">
                          ★ {product.rating}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <button className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button className="p-2 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Placeholder for other tabs */}
          {activeTab === "orders" && (
            <div className="text-center py-20">
              <ShoppingBag className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-white mb-2">
                Order Management
              </h2>
              <p className="text-gray-500">
                Full order management system coming soon.
              </p>
            </div>
          )}
          {activeTab === "customers" && (
            <div className="text-center py-20">
              <Users className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-white mb-2">
                Customer Management
              </h2>
              <p className="text-gray-500">
                Customer management system coming soon.
              </p>
            </div>
          )}
          {activeTab === "analytics" && (
            <div className="text-center py-20">
              <BarChart3 className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-white mb-2">
                Analytics Dashboard
              </h2>
              <p className="text-gray-500">
                Advanced analytics coming soon.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
