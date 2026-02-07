"use client";

import { useState, useEffect } from "react";
import { Country, countries } from "@/lib/countries";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Storefront from "@/components/Storefront";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import CustomCursor from "@/components/CustomCursor";

interface ClientPageProps {
    dict: any;
    lang: string;
}

export default function ClientPage({ dict, lang }: ClientPageProps) {
    const [currentCountry, setCurrentCountry] = useState<Country>(countries[0]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        // Only show loading screen if user hasn't seen it this session
        const hasLoaded = sessionStorage.getItem('prism_has_loaded');
        if (!hasLoaded) {
            setIsLoading(true);
            const timer = setTimeout(() => {
                setIsLoading(false);
                sessionStorage.setItem('prism_has_loaded', 'true');
            }, 1500);
            return () => clearTimeout(timer);
        }
    }, []);

    return (
        <>
            <LoadingScreen isLoading={isLoading} />
            <CustomCursor />
            <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
                <Navbar
                    currentCountry={currentCountry}
                    onCountryChange={setCurrentCountry}
                    dict={dict.navbar}
                    lang={lang}
                />
                <Hero
                    country={currentCountry}
                    dict={dict.hero}
                    lang={lang}
                />
                <Storefront country={currentCountry} />
                <Footer />
            </div>
        </>
    );
}
