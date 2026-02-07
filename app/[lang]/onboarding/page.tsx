"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { User, ArrowRight } from "lucide-react";
import prismLogo from "@/assets/prism-logo.png";

export default function Onboarding() {
    const [username, setUsername] = useState("");
    const [displayName, setDisplayName] = useState("");
    const router = useRouter();

    const handleContinue = () => {
        if (!username.trim() || !displayName.trim()) {
            return;
        }

        // Save to localStorage (mock database)
        localStorage.setItem(
            "prism_user",
            JSON.stringify({
                username: username.trim(),
                displayName: displayName.trim(),
                createdAt: new Date().toISOString(),
            })
        );

        // Get current locale from pathname
        const currentLocale = window.location.pathname.split('/')[1] || 'en';

        // Redirect to dashboard with locale
        router.push(`/${currentLocale}/dashboard`);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            handleContinue();
        }
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                {/* Logo */}
                <div className="flex items-center justify-center gap-2 mb-8">
                    <img
                        src={prismLogo.src}
                        alt="Prism Logo"
                        className="w-10 h-10 dark:invert"
                    />
                    <span className="font-bold text-3xl tracking-tight">Prism.</span>
                </div>

                {/* Card */}
                <div className="bg-card border-4 border-border rounded-3xl p-8 shadow-[8px_8px_0_0_hsl(var(--border))]">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center">
                            <User className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold">Welcome to Prism!</h1>
                            <p className="text-muted-foreground text-sm">
                                Let's set up your creator profile
                            </p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {/* Username Input */}
                        <div>
                            <label className="block text-sm font-semibold mb-2">
                                Choose your username
                            </label>
                            <div className="relative">
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) =>
                                        setUsername(e.target.value.toLowerCase().replace(/\s/g, ""))
                                    }
                                    onKeyPress={handleKeyPress}
                                    placeholder="yourname"
                                    className="w-full bg-secondary border-2 border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary font-mono"
                                />
                                <div className="mt-2 text-xs text-muted-foreground font-mono">
                                    prism.bio/
                                    <span className="text-primary font-semibold">
                                        {username || "yourname"}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Display Name Input */}
                        <div>
                            <label className="block text-sm font-semibold mb-2">
                                Display Name
                            </label>
                            <input
                                type="text"
                                value={displayName}
                                onChange={(e) => setDisplayName(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Your Name"
                                className="w-full bg-secondary border-2 border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                        </div>

                        {/* Continue Button */}
                        <button
                            onClick={handleContinue}
                            disabled={!username.trim() || !displayName.trim()}
                            className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[4px_4px_0_0_hsl(var(--primary-foreground))] disabled:shadow-none hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_hsl(var(--primary-foreground))] active:translate-y-1 active:shadow-none"
                        >
                            Continue
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="mt-6 pt-6 border-t border-border">
                        <p className="text-xs text-muted-foreground text-center">
                            By continuing, you agree to Prism's terms and privacy policy
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
