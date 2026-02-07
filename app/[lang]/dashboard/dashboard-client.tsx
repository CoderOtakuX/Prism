"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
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
    Save,
    Clock,
    CheckCircle,
    AlertCircle,
    Plus,
    ExternalLink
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
import { signout } from "../login/actions";
import { User } from "@supabase/supabase-js";
import ProductList from "@/components/ProductList";
import AddProductForm from "@/components/AddProductForm";
import type { Product } from "@/lib/products";
import RecentSales from "@/components/RecentSales";
import { requestPayout } from "@/app/actions/payouts";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

// Empty data for new users
const revenueData = [
    { month: "Jan", revenue: 0 },
    { month: "Feb", revenue: 0 },
    { month: "Mar", revenue: 0 },
    { month: "Apr", revenue: 0 },
    { month: "May", revenue: 0 },
    { month: "Jun", revenue: 0 },
    { month: "Jul", revenue: 0 },
];

const withdrawals: any[] = [];
const mockProducts: any[] = [];

type TabType = "products" | "analytics" | "payouts" | "settings";

const sidebarItems: { icon: typeof Package; label: string; id: TabType }[] = [
    { icon: Package, label: "Products", id: "products" },
    { icon: BarChart3, label: "Analytics", id: "analytics" },
    { icon: Wallet, label: "Payouts", id: "payouts" },
    { icon: Settings, label: "Settings", id: "settings" },
];

interface DashboardClientProps {
    user: User;
    products?: Product[];
    username?: string;
    recentSales?: any[];
    totalSales?: number;
    totalRevenue?: number;
    financials?: {
        availableBalance: number;
        totalRevenue: number;
        totalWithdrawn: number;
    };
    payoutsHistory?: any[];
    activeProductsCount?: number;
    customerCount?: number;
}

export default function DashboardClient({ user, products, username, recentSales = [], totalSales = 0, totalRevenue = 0, financials, payoutsHistory = [], activeProductsCount = 0, customerCount = 0 }: DashboardClientProps) {
    const [activeTab, setActiveTab] = useState<TabType>("analytics");
    const [profileForm, setProfileForm] = useState({
        name: user.user_metadata?.full_name || "Creator",
        email: user.email || "",
        bio: "Digital product creator helping others build their online businesses."
    });

    const router = useRouter();
    const [isWithdrawing, setIsWithdrawing] = useState(false);

    const handleLogout = async () => {
        await signout();
    };

    const handleWithdraw = async () => {
        if (!financials || financials.availableBalance <= 0) return;

        // 1. Confirm Dialog (Basic Browser Confirm for simplicity, or Custom Modal)
        if (!confirm("Initiate wire transfer to your connected bank account?")) return;

        setIsWithdrawing(true);

        try {
            // 2. Simulate Network Delay
            await new Promise(resolve => setTimeout(resolve, 2000));

            // 3. Call Server Action
            const result = await requestPayout(financials.availableBalance);

            if (result.success) {
                toast.success("Funds sent! Check your bank statement.");
                router.refresh(); // REFRESH UI
            } else {
                toast.error(result.message || "Payout failed");
            }
        } catch (error) {
            console.error("Payout error", error);
            toast.error("An unexpected error occurred.");
        } finally {
            setIsWithdrawing(false);
        }
    };

    const handleTabChange = (tabId: TabType) => {
        setActiveTab(tabId);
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
        <div className="min-h-screen bg-background flex">
            {/* Sidebar (Always Visible on Desktop) */}
            <aside
                className="hidden lg:flex flex-col w-64 bg-card border-r border-border fixed inset-y-0 left-0 z-40"
            >
                {/* Logo */}
                <div className="p-6 border-b border-border">
                    <div className="flex items-center gap-2">
                        <img src={prismLogo.src} alt="Prism" className="w-8 h-8 dark:invert" />
                        <span className="font-bold text-xl">Prism.</span>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4 space-y-2">
                    {sidebarItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => handleTabChange(item.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === item.id
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                                }`}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                        </button>
                    ))}
                </nav>

                {/* Bottom */}
                <div className="p-4 border-t border-border space-y-2">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Mobile Bottom Navigation Bar */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border px-6 py-2 flex items-center justify-between shadow-[0_-4px_10px_rgba(0,0,0,0.1)]">
                {sidebarItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-colors ${activeTab === item.id
                            ? "text-primary"
                            : "text-muted-foreground hover:text-foreground"
                            }`}
                    >
                        <item.icon className="w-6 h-6" />
                        <span className="text-[10px] font-medium">{item.label}</span>
                    </button>
                ))}
            </div>

            {/* Main Content */}
            <main className="flex-1 p-4 lg:p-8 pt-8 lg:pt-8 overflow-x-hidden ml-0 lg:ml-64 pb-24 lg:pb-8">
                <div className="max-w-6xl mx-auto space-y-8">
                    {/* Analytics View */}
                    {activeTab === "analytics" && (
                        <>
                            {/* Header */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                            >
                                <div>
                                    <h1 className="text-3xl md:text-4xl font-bold mb-2">Creator Dashboard</h1>
                                    <p className="text-muted-foreground">Welcome, {user.email}! Here's your performance overview.</p>
                                </div>
                                {username && (
                                    <a
                                        href={`/${username}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 bg-white dark:bg-card border border-border px-4 py-2 rounded-xl text-sm font-medium hover:bg-secondary transition-colors shadow-sm"
                                    >
                                        <span>View Public Store</span>
                                        <ExternalLink className="w-4 h-4" />
                                    </a>
                                )}
                            </motion.div>

                            {/* Stats Grid */}
                            <motion.div
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                            >
                                <div className="bg-card border border-border rounded-3xl p-4 md:p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                                            <DollarSign className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                                        </div>
                                    </div>
                                    <p className="text-2xl md:text-3xl font-bold">
                                        {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(totalRevenue)}
                                    </p>
                                    <p className="text-muted-foreground text-xs md:text-sm">Total Revenue</p>
                                </div>

                                <div className="bg-card border border-border rounded-3xl p-4 md:p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="w-10 h-10 md:w-12 md:h-12 bg-accent/10 rounded-2xl flex items-center justify-center">
                                            <ShoppingBag className="w-5 h-5 md:w-6 md:h-6 text-accent" />
                                        </div>
                                    </div>
                                    <p className="text-2xl md:text-3xl font-bold">{totalSales}</p>
                                    <p className="text-muted-foreground text-xs md:text-sm">Total Sales</p>
                                </div>

                                <div className="bg-card border border-border rounded-3xl p-4 md:p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="w-10 h-10 md:w-12 md:h-12 bg-secondary rounded-2xl flex items-center justify-center">
                                            <Users className="w-5 h-5 md:w-6 md:h-6 text-foreground" />
                                        </div>
                                    </div>
                                    <p className="text-2xl md:text-3xl font-bold">{customerCount}</p>
                                    <p className="text-muted-foreground text-xs md:text-sm">Customers</p>
                                </div>

                                <div className="bg-card border border-border rounded-3xl p-4 md:p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="w-10 h-10 md:w-12 md:h-12 bg-primary rounded-2xl flex items-center justify-center">
                                            <Package className="w-5 h-5 md:w-6 md:h-6 text-primary-foreground" />
                                        </div>
                                    </div>
                                    <p className="text-2xl md:text-3xl font-bold">{activeProductsCount}</p>
                                    <p className="text-muted-foreground text-xs md:text-sm">Active Products</p>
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
                                    <div className="h-64 min-w-[300px] flex items-center justify-center text-muted-foreground">
                                        No revenue data available yet.
                                    </div>
                                </motion.div>

                                {/* Recent Sales */}
                                <motion.div
                                    className="lg:col-span-2 bg-card border border-border rounded-3xl p-4 md:p-6 overflow-x-auto"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                >
                                    <div className="min-w-[300px]">
                                        <RecentSales sales={recentSales} />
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
                                <AddProductForm />
                            </div>

                            <ProductList products={products || []} />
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
                                        <p className="text-4xl md:text-5xl font-bold text-accent">
                                            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(financials?.availableBalance || 0)}
                                        </p>
                                    </div>
                                    <button
                                        onClick={handleWithdraw}
                                        disabled={!financials || financials.availableBalance <= 0 || isWithdrawing}
                                        className="bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                    >
                                        {isWithdrawing ? (
                                            <>
                                                <Loader2 className="w-5 h-5 animate-spin" />
                                                Processing...
                                            </>
                                        ) : (
                                            "Withdraw to Bank"
                                        )}
                                    </button>
                                </div>
                                <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-border">
                                    <div>
                                        <p className="text-muted-foreground text-sm">Total Revenue</p>
                                        <p className="text-xl font-bold">
                                            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(financials?.totalRevenue || 0)}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-muted-foreground text-sm">Total Withdrawn</p>
                                        <p className="text-xl font-bold">
                                            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(financials?.totalWithdrawn || 0)}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Recent Withdrawals */}
                            <div className="bg-card border border-border rounded-3xl p-6">
                                <h2 className="text-xl font-bold mb-6">Recent Withdrawals</h2>
                                {payoutsHistory && payoutsHistory.length > 0 ? (
                                    <div className="space-y-4">
                                        {payoutsHistory.map((payout: any) => (
                                            <div key={payout.id} className="flex items-center justify-between p-4 bg-secondary/30 rounded-xl">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent">
                                                        <Wallet className="w-5 h-5" />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold">Wire Transfer</p>
                                                        <p className="text-xs text-muted-foreground">
                                                            {new Date(payout.created_at).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-bold">
                                                        {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(payout.amount)}
                                                    </p>
                                                    <div className="flex items-center justify-end gap-1 mt-1">
                                                        {getStatusIcon(payout.status)}
                                                        <span className="text-xs capitalize">{payout.status}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-muted-foreground text-center py-8">
                                        No withdrawals yet.
                                    </div>
                                )}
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
                                            readOnly
                                            className="w-full bg-secondary border border-border rounded-xl px-4 py-3 opacity-70 cursor-not-allowed"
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
}
