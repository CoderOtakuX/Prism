import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import {
  Package,
  BarChart3,
  Wallet,
  Settings,
  LogOut,
  TrendingUp,
  DollarSign,
  Users,
  ShoppingBag,
  ChevronRight,
  Menu,
  X,
  Edit,
  Trash2,
  Clock,
  CheckCircle,
  AlertCircle,
  Save,
  Home
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import prismLogo from "@/assets/prism-logo.png";
import { mockProducts } from "@/lib/products";

const revenueData = [
  { month: "Jan", revenue: 2400 },
  { month: "Feb", revenue: 3200 },
  { month: "Mar", revenue: 2800 },
  { month: "Apr", revenue: 4200 },
  { month: "May", revenue: 5100 },
  { month: "Jun", revenue: 4800 },
  { month: "Jul", revenue: 6200 },
];

const withdrawals = [
  { id: 1, amount: "$4,500", destination: "Stripe → Bank of America", status: "processing", date: "Feb 3, 2026" },
  { id: 2, amount: "$2,800", destination: "Stripe → Chase", status: "completed", date: "Jan 28, 2026" },
  { id: 3, amount: "$1,950", destination: "Stripe → Bank of America", status: "completed", date: "Jan 15, 2026" },
  { id: 4, amount: "$3,200", destination: "Stripe → Chase", status: "completed", date: "Jan 2, 2026" },
];

type TabType = "products" | "analytics" | "payouts" | "settings";

const sidebarItems: { icon: typeof Package; label: string; id: TabType }[] = [
  { icon: Package, label: "Products", id: "products" },
  { icon: BarChart3, label: "Analytics", id: "analytics" },
  { icon: Wallet, label: "Payouts", id: "payouts" },
  { icon: Settings, label: "Settings", id: "settings" },
];

interface DashboardProps {
  onLogout?: () => void;
}

const Dashboard = ({ onLogout }: DashboardProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>("analytics");
  const [profileForm, setProfileForm] = useState({
    name: "Alex Creator",
    email: "alex@prism.io",
    bio: "Digital product creator helping others build their online businesses."
  });
  const navigate = useNavigate();

  // Real-time data fetching
  const { data: productsCount = 0 } = useQuery({
    queryKey: ['products-count'],
    queryFn: async () => {
      const { count, error } = await supabase
        .from('products')
        .select('*', { count: 'exact', head: true });
      if (error) return 0;
      return count || 0;
    },
    refetchInterval: 5000, // Refetch every 5 seconds
  });

  const { data: revenue = 0 } = useQuery({
    queryKey: ['revenue'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('sales')
        .select('amount');
      if (error) return 0;
      return data?.reduce((sum, sale) => sum + Number(sale.amount), 0) || 0;
    },
    refetchInterval: 5000,
  });

  const { data: salesCount = 0 } = useQuery({
    queryKey: ['sales-count'],
    queryFn: async () => {
      const { count, error } = await supabase
        .from('sales')
        .select('*', { count: 'exact', head: true });
      if (error) return 0;
      return count || 0;
    },
    refetchInterval: 5000,
  });

  const { data: customersCount = 0 } = useQuery({
    queryKey: ['customers-count'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('sales')
        .select('customer_email');
      if (error) return 0;
      const uniqueEmails = new Set(data?.map(sale => sale.customer_email));
      return uniqueEmails.size;
    },
    refetchInterval: 5000,
  });

  const { data: recentSales = [] } = useQuery({
    queryKey: ['recent-sales'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('sales')
        .select('*, products(title)')
        .order('created_at', { ascending: false })
        .limit(5);
      if (error) return [];
      return data?.map(sale => ({
        id: sale.id,
        product: sale.products?.title || 'Unknown Product',
        price: `${sale.currency === 'USD' ? '$' : ''}${sale.amount}`,
        country: '🌍',
        customer: sale.customer_name || 'Anonymous',
        time: new Date(sale.created_at).toLocaleTimeString(),
      })) || [];
    },
    refetchInterval: 5000,
  });

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
    navigate("/");
  };

  const handleTabChange = (tabId: TabType) => {
    setActiveTab(tabId);
    setSidebarOpen(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "processing":
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case "completed":
        return <CheckCircle className="w-4 h-4 text-accent" />;
      default:
        return <AlertCircle className="w-4 h-4 text-muted-foreground" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-3 bg-gray-900 rounded-xl border border-gray-800"
      >
        {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-black border-r border-gray-800 flex flex-col transform transition-transform lg:transform-none ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Logo */}
        <div className="p-6 border-b border-gray-800">
          <Link to="/" className="flex items-center gap-2">
            <span className="font-bold text-xl bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">Prism.</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === item.id
                  ? "bg-red-600 text-white"
                  : "text-gray-400 hover:bg-gray-900 hover:text-white"
                }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        {/* Bottom */}
        <div className="p-4 border-t border-gray-800 space-y-2">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-red-600/10 hover:text-red-500 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 p-4 lg:p-8 pt-20 lg:pt-8 overflow-x-hidden">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Analytics View */}
          {activeTab === "analytics" && (
            <>
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h1 className="text-3xl md:text-4xl font-bold mb-2 text-white">Creator Dashboard</h1>
                <p className="text-gray-400">Welcome back! Here's your performance overview.</p>
              </motion.div>

              {/* Stats Grid with Real-Time Data */}
              <motion.div
                className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                {/* Revenue - RED */}
                <div className="bg-black/50 border border-gray-800 rounded-3xl p-4 md:p-6 backdrop-blur-xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-red-600/10 rounded-2xl flex items-center justify-center">
                      <DollarSign className="w-5 h-5 md:w-6 md:h-6 text-red-500" />
                    </div>
                    <span className="text-green-500 text-xs md:text-sm font-medium flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 md:w-4 md:h-4" />
                      +12%
                    </span>
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-white">${revenue.toFixed(2)}</p>
                  <p className="text-gray-400 text-xs md:text-sm">Total Revenue</p>
                </div>

                {/* Sales - GREEN */}
                <div className="bg-black/50 border border-gray-800 rounded-3xl p-4 md:p-6 backdrop-blur-xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-green-600/10 rounded-2xl flex items-center justify-center">
                      <ShoppingBag className="w-5 h-5 md:w-6 md:h-6 text-green-500" />
                    </div>
                    <span className="text-green-500 text-xs md:text-sm font-medium flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 md:w-4 md:h-4" />
                      +8%
                    </span>
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-white">{salesCount}</p>
                  <p className="text-gray-400 text-xs md:text-sm">Total Sales</p>
                </div>

                {/* Customers - BLUE */}
                <div className="bg-black/50 border border-gray-800 rounded-3xl p-4 md:p-6 backdrop-blur-xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-600/10 rounded-2xl flex items-center justify-center">
                      <Users className="w-5 h-5 md:w-6 md:h-6 text-blue-500" />
                    </div>
                    <span className="text-green-500 text-xs md:text-sm font-medium flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 md:w-4 md:h-4" />
                      +23%
                    </span>
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-white">{customersCount}</p>
                  <p className="text-gray-400 text-xs md:text-sm">Customers</p>
                </div>

                {/* Active Products - ORANGE */}
                <div className="bg-black/50 border border-gray-800 rounded-3xl p-4 md:p-6 backdrop-blur-xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-600/10 rounded-2xl flex items-center justify-center">
                      <Package className="w-5 h-5 md:w-6 md:h-6 text-orange-500" />
                    </div>
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-white">{productsCount}</p>
                  <p className="text-gray-400 text-xs md:text-sm">Active Products</p>
                </div>
              </motion.div>

              {/* Charts & Sales */}
              <div className="grid lg:grid-cols-5 gap-6">
                {/* Revenue Chart */}
                <motion.div
                  className="lg:col-span-3 bg-card border border-border rounded-3xl p-4 md:p-6 overflow-x-auto"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <h2 className="text-xl font-bold mb-6">Revenue Overview</h2>
                  <div className="h-64 min-w-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={revenueData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "12px",
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="revenue"
                          stroke="hsl(var(--primary))"
                          strokeWidth={3}
                          dot={{ fill: "hsl(var(--primary))", strokeWidth: 2 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </motion.div>

                {/* Recent Sales */}
                <motion.div
                  className="lg:col-span-2 bg-card border border-border rounded-3xl p-4 md:p-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold">Recent Sales</h2>
                    <button className="text-sm text-primary font-medium flex items-center gap-1">
                      View All
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="space-y-3">
                    {recentSales.map((sale) => (
                      <div
                        key={sale.id}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-secondary/50 transition-colors"
                      >
                        <span className="text-xl md:text-2xl">{sale.country}</span>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{sale.product}</p>
                          <p className="text-xs text-muted-foreground hidden sm:block">{sale.customer} • {sale.time}</p>
                          <p className="text-xs text-muted-foreground sm:hidden">{sale.time}</p>
                        </div>
                        <span className="font-bold text-accent text-sm">{sale.price}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </>
          )}

          {/* Products View */}
          {activeTab === "products" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold mb-2">Your Products</h1>
                  <p className="text-muted-foreground">Manage your digital products.</p>
                </div>
                <button className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity flex items-center gap-2 justify-center">
                  <Package className="w-5 h-5" />
                  Add Product
                </button>
              </div>

              <div className="bg-card border border-border rounded-3xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left p-4 font-semibold">Product</th>
                        <th className="text-left p-4 font-semibold hidden sm:table-cell">Category</th>
                        <th className="text-left p-4 font-semibold">Price</th>
                        <th className="text-right p-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockProducts.map((product) => (
                        <tr key={product.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                          <td className="p-4">
                            <div>
                              <p className="font-medium">{product.title}</p>
                              <p className="text-sm text-muted-foreground sm:hidden">{product.category}</p>
                            </div>
                          </td>
                          <td className="p-4 hidden sm:table-cell">
                            <span className="bg-secondary px-3 py-1 rounded-full text-sm">
                              {product.category}
                            </span>
                          </td>
                          <td className="p-4">
                            <span className="text-accent font-semibold">${product.priceUSD}</span>
                          </td>
                          <td className="p-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                                <Edit className="w-4 h-4" />
                              </button>
                              <button className="p-2 hover:bg-destructive/10 hover:text-destructive rounded-lg transition-colors">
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
            </motion.div>
          )}

          {/* Payouts View */}
          {activeTab === "payouts" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Payouts</h1>
                <p className="text-muted-foreground">Track your withdrawals and earnings.</p>
              </div>

              {/* Balance Card */}
              <div className="bg-card border border-border rounded-3xl p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <p className="text-muted-foreground mb-1">Available Balance</p>
                    <p className="text-4xl md:text-5xl font-bold text-accent">$4,829.00</p>
                  </div>
                  <button className="bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold hover:opacity-90 transition-opacity">
                    Withdraw to Bank
                  </button>
                </div>
              </div>

              {/* Recent Withdrawals */}
              <div className="bg-card border border-border rounded-3xl p-6">
                <h2 className="text-xl font-bold mb-6">Recent Withdrawals</h2>
                <div className="space-y-4">
                  {withdrawals.map((withdrawal) => (
                    <div
                      key={withdrawal.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-secondary/30 rounded-2xl gap-3"
                    >
                      <div className="flex items-center gap-3">
                        {getStatusIcon(withdrawal.status)}
                        <div>
                          <p className="font-semibold">{withdrawal.amount}</p>
                          <p className="text-sm text-muted-foreground">{withdrawal.destination}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between sm:justify-end gap-4">
                        <span className={`text-sm font-medium capitalize px-3 py-1 rounded-full ${withdrawal.status === "processing"
                            ? "bg-yellow-500/10 text-yellow-500"
                            : "bg-accent/10 text-accent"
                          }`}>
                          {withdrawal.status}
                        </span>
                        <span className="text-sm text-muted-foreground">{withdrawal.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Settings View */}
          {activeTab === "settings" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Settings</h1>
                <p className="text-muted-foreground">Update your profile and preferences.</p>
              </div>

              <div className="bg-card border border-border rounded-3xl p-6 md:p-8">
                <h2 className="text-xl font-bold mb-6">Profile Information</h2>
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name</label>
                    <input
                      type="text"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      className="w-full bg-secondary border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      value={profileForm.email}
                      onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                      className="w-full bg-secondary border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Bio</label>
                    <textarea
                      value={profileForm.bio}
                      onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                      rows={4}
                      className="w-full bg-secondary border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    />
                  </div>
                  <button
                    type="button"
                    className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
                  >
                    <Save className="w-5 h-5" />
                    Save Changes
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
