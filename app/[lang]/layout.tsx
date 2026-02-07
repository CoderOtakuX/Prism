import { Inter } from "next/font/google";
import "../globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LingoProvider } from "@lingo.dev/compiler/react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import Providers from "./providers";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
    children,
    params: { lang },
}: {
    children: React.ReactNode;
    params: { lang: string };
}) {
    return (
        <html lang={lang} suppressHydrationWarning>
            <body className={inter.className} suppressHydrationWarning>
                <LingoProvider>
                    <ThemeProvider
                        attribute="class"
                        defaultTheme="system"
                        enableSystem
                        disableTransitionOnChange
                    >
                        <Providers>
                            <TooltipProvider>
                                <Toaster />
                                <Sonner />
                                <div className="px-4 sm:px-6 lg:px-8 min-h-screen">
                                    {children}
                                </div>
                            </TooltipProvider>
                        </Providers>
                    </ThemeProvider>
                </LingoProvider>
            </body>
        </html>
    );
}
