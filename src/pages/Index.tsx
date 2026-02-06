import { useState, useEffect } from "react";
import { Country } from "@/lib/countries";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Storefront from "@/components/Storefront";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import CustomCursor from "@/components/CustomCursor";

interface IndexProps {
  currentCountry: Country;
  onCountryChange: (country: Country) => void;
  isDark: boolean;
  onThemeToggle: () => void;
  onLogin: () => void;
}

const Index = ({ currentCountry, onCountryChange, isDark, onThemeToggle, onLogin }: IndexProps) => {
  const [isLoading, setIsLoading] = useState(() => {
    // Only show loading screen if user hasn't seen it this session
    return !sessionStorage.getItem('prism_has_loaded');
  });

  useEffect(() => {
    if (isLoading) {
      const timer = setTimeout(() => {
        setIsLoading(false);
        sessionStorage.setItem('prism_has_loaded', 'true');
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  return (
    <>
      <LoadingScreen isLoading={isLoading} />
      <CustomCursor />
      <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
        <Navbar
          currentCountry={currentCountry}
          onCountryChange={onCountryChange}
          isDark={isDark}
          onThemeToggle={onThemeToggle}
        />
        <Hero country={currentCountry} />
        <Storefront country={currentCountry} />
        <Footer />
      </div>
    </>
  );
};

export default Index;
