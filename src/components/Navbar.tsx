import { useState } from "react";
import { Link } from "react-router-dom";
import { Moon, Sun, ChevronDown, Menu, X, User } from "lucide-react";
import { countries, Country } from "@/lib/countries";
import prismLogo from "@/assets/prism-logo.png";

interface NavbarProps {
  currentCountry: Country;
  onCountryChange: (country: Country) => void;
  isDark: boolean;
  onThemeToggle: () => void;
  onLogin?: () => void;
}

const Navbar = ({ currentCountry, onCountryChange, isDark, onThemeToggle, onLogin }: NavbarProps) => {
  const [isCountryOpen, setIsCountryOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);



  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl">
      <div className="glass-nav rounded-full px-4 py-3 md:px-8 md:py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src={prismLogo}
            alt="Prism Logo"
            className="w-7 h-7 dark:invert"
          />
          <span className="font-bold text-xl tracking-tight">Prism.</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-3">
          {/* Country Switcher */}
          <div className="relative">
            <button
              onClick={() => setIsCountryOpen(!isCountryOpen)}
              className="flex items-center gap-2 bg-secondary hover:bg-secondary/80 rounded-xl px-4 py-2 transition-all duration-200"
            >
              <span className="text-lg">{currentCountry.flag}</span>
              <span className="font-medium">{currentCountry.currency}</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isCountryOpen ? "rotate-180" : ""}`} />
            </button>

            {isCountryOpen && (
              <div className="absolute top-full right-0 mt-2 bg-popover border-2 border-border rounded-2xl shadow-xl overflow-hidden min-w-[200px] z-50">
                {countries.map((country) => (
                  <button
                    key={country.code}
                    onClick={() => {
                      onCountryChange(country);
                      setIsCountryOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-secondary transition-colors ${currentCountry.code === country.code ? "bg-secondary" : ""
                      }`}
                  >
                    <span className="text-lg">{country.flag}</span>
                    <div className="flex-1 text-left">
                      <span className="font-medium block">{country.name}</span>
                      <span className="text-xs text-muted-foreground">{country.language}</span>
                    </div>
                    <span className="text-muted-foreground text-sm">{country.currency}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={onThemeToggle}
            className="p-3 bg-secondary hover:bg-secondary/80 rounded-xl transition-all duration-200"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Login Button */}
          <Link
            to="/login"
            className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-xl font-medium hover:opacity-90 transition-opacity"
          >
            <User className="w-4 h-4" />
            <span>Login</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden mt-2 glass-nav rounded-3xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-medium text-sm text-muted-foreground">Region</span>
            <div className="flex gap-2">
              {countries.map((country) => (
                <button
                  key={country.code}
                  onClick={() => {
                    onCountryChange(country);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`p-2 rounded-xl transition-all ${currentCountry.code === country.code ? "bg-primary text-primary-foreground" : "bg-secondary"
                    }`}
                >
                  <span className="text-lg">{country.flag}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-medium text-sm text-muted-foreground">Theme</span>
            <button
              onClick={onThemeToggle}
              className="p-3 bg-secondary rounded-xl"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
          <Link
            to="/login"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center justify-center gap-2 w-full bg-primary text-primary-foreground py-3 rounded-xl font-medium"
          >
            <User className="w-4 h-4" />
            <span>Login to Dashboard</span>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
