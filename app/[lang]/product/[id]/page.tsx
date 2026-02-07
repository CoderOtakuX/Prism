"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ShoppingCart, Shield, Zap, Palette, Video, BookOpen, Package, Layout, FileText } from "lucide-react";
import { mockProducts } from "@/lib/products";
import { Country, calculateLocalPrice, countries } from "@/lib/countries";
import { useState } from "react";

const categoryStyles: Record<string, { gradient: string; icon: React.ElementType }> = {
    Design: {
        gradient: "bg-gradient-to-br from-[#1a0a2e] via-[#3d1a6d] to-[#0a1628]",
        icon: Palette,
    },
    Bundle: {
        gradient: "bg-gradient-to-br from-[#0a1628] via-[#1a3a5c] to-[#2d1a4d]",
        icon: Package,
    },
    Course: {
        gradient: "bg-gradient-to-br from-[#2d0a0a] via-[#5c1a1a] to-[#1a0a0a]",
        icon: Video,
    },
    Assets: {
        gradient: "bg-gradient-to-br from-[#1a2d0a] via-[#3a5c1a] to-[#0a1a0a]",
        icon: Layout,
    },
    Template: {
        gradient: "bg-gradient-to-br from-[#0a2d2d] via-[#1a5c5c] to-[#0a1a2d]",
        icon: FileText,
    },
    "E-book": {
        gradient: "bg-gradient-to-br from-[#0a2d1a] via-[#1a5c3a] to-[#0a1a1a]",
        icon: BookOpen,
    },
};

export default function ProductDetail() {
    const params = useParams();
    const router = useRouter();
    const [country] = useState<Country>(countries[0]);
    const product = mockProducts.find((p) => p.id === params.id);

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
                    <Link href="/" className="btn-primary">Go Back Home</Link>
                </div>
            </div>
        );
    }

    const { original, local, hasPPP } = calculateLocalPrice(product.priceUSD, country);
    const style = categoryStyles[product.category] || categoryStyles.Design;
    const IconComponent = style.icon;

    return (
        <div className="min-h-screen bg-background flex flex-col">
            {/* Minimal Back Button */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 md:p-6"
            >
                <button
                    onClick={() => router.push("/")}
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Store</span>
                </button>
            </motion.div>

            {/* Centered Checkout Content */}
            <div className="flex-1 flex items-center justify-center px-4 pb-16">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-lg space-y-8"
                >
                    {/* Large Gradient Cover */}
                    <div className={`aspect-video rounded-3xl overflow-hidden relative ${style.gradient}`}>
                        {/* Mesh overlay */}
                        <div
                            className="absolute inset-0"
                            style={{
                                background: "radial-gradient(ellipse at 20% 30%, rgba(255, 255, 255, 0.1) 0%, transparent 50%), radial-gradient(ellipse at 80% 70%, rgba(255, 255, 255, 0.05) 0%, transparent 50%)"
                            }}
                        />

                        {/* Noise texture */}
                        <div className="absolute inset-0 opacity-20" style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                        }} />

                        {/* Centered Icon */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <IconComponent className="w-24 h-24 text-white/80" strokeWidth={1.5} />
                        </div>

                        {/* Category Badge */}
                        <div className="absolute top-4 left-4">
                            <span className="bg-background/90 backdrop-blur-sm text-foreground text-sm font-semibold px-4 py-2 rounded-full">
                                {product.category}
                            </span>
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="text-center space-y-3">
                        <h1 className="text-3xl md:text-4xl font-bold">{product.title}</h1>
                        <p className="text-muted-foreground text-lg">{product.description}</p>
                    </div>

                    {/* Smart Pricing Block */}
                    <div className="bg-secondary rounded-3xl p-6 md:p-8 border-2 border-border space-y-4">
                        <div className="text-center space-y-1">
                            <p className="text-sm text-muted-foreground">
                                Standard Price (USA)
                            </p>
                            <p className="text-2xl text-muted-foreground line-through">${product.priceUSD}</p>
                        </div>

                        {hasPPP && (
                            <div className="border-t border-border pt-4 text-center space-y-1">
                                <p className="text-sm text-muted-foreground">
                                    Your Price ({country.name})
                                </p>
                                <p className="text-5xl font-bold text-accent">{local}</p>
                                <p className="text-sm text-accent font-medium">
                                    You save {Math.round((1 - country.pppFactor) * 100)}% with PPP pricing!
                                </p>
                            </div>
                        )}

                        {!hasPPP && (
                            <div className="border-t border-border pt-4 text-center space-y-1">
                                <p className="text-sm text-muted-foreground">
                                    Your Price ({country.name})
                                </p>
                                <p className="text-5xl font-bold text-accent">{local}</p>
                            </div>
                        )}
                    </div>

                    {/* Buy Now Button with Pulse */}
                    <motion.button
                        className="w-full bg-primary text-primary-foreground rounded-full py-5 font-bold text-xl flex items-center justify-center gap-3 hover:scale-105 transition-transform"
                        animate={{
                            boxShadow: [
                                "0 0 0 0 rgba(255, 59, 48, 0.4)",
                                "0 0 0 20px rgba(255, 59, 48, 0)",
                                "0 0 0 0 rgba(255, 59, 48, 0)"
                            ]
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeOut"
                        }}
                    >
                        <ShoppingCart className="w-6 h-6" />
                        Buy Now with Stripe
                    </motion.button>

                    {/* Trust Badges */}
                    <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                            <Shield className="w-4 h-4" />
                            Secure Payment
                        </span>
                        <span className="flex items-center gap-1">
                            <Zap className="w-4 h-4" />
                            Instant Delivery
                        </span>
                    </div>

                    {/* Description */}
                    <div className="space-y-3 text-center">
                        <p className="text-muted-foreground">
                            This comprehensive digital product is designed for creators who want to take their skills to the next level. Includes lifetime access, future updates, and priority support.
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* Powered by Prism Footer */}
            <motion.footer
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-center py-6 text-sm text-muted-foreground"
            >
                Powered by <span className="font-semibold">Prism</span>
            </motion.footer>
        </div>
    );
}
