"use client";

import { Globe, ArrowRightLeft, Bell, Zap, ChevronDown } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { Country } from "@/lib/countries";

interface HeroProps {
  country: Country;
  dict?: any;
  lang?: string;
}

const Hero = ({ country, dict, lang }: HeroProps) => {
  const { translations } = country;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 80,
        damping: 12,
      },
    },
  };

  return (
    <section className="min-h-screen pt-32 pb-20 px-4 md:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Side - Copy */}
          <motion.div
            className="space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            key={country.code} // Re-animate on country change
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 bg-secondary rounded-full px-4 py-2"
            >
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse-soft" />
              <span className="text-sm font-medium">Now supporting 150+ countries</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tight"
            >
              {dict?.title || 'Sell Globally.'}
              <br />
              <span className="text-primary">{dict?.title?.split('.')[1]?.trim() || 'Earn Locally.'}</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-muted-foreground max-w-lg leading-relaxed"
            >
              {dict?.subtitle || 'The first Link-in-Bio that speaks every language.'}
              <span className="text-foreground font-medium"> Fair pricing for fans worldwide.</span>
            </motion.p>

            {/* Translation Badge */}
            {translations.translatedBy && (
              <motion.div
                variants={itemVariants}
                className="inline-flex items-center gap-2 bg-accent/10 text-accent rounded-full px-4 py-2 text-sm font-medium"
              >
                <Globe className="w-4 h-4" />
                {translations.translatedBy}
              </motion.div>
            )}

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button className="btn-primary text-lg">
                {dict?.cta || 'Start Selling Free'}
              </button>
              <button
                className="btn-outline text-lg"
                onClick={() => {
                  document.getElementById('products-grid')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {translations.ctaSecondary}
              </button>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex items-center gap-6 pt-4"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-secondary border-2 border-background flex items-center justify-center text-sm font-medium"
                  >
                    {["A", "M", "K", "J"][i - 1]}
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="text-foreground font-semibold">2,400+</span> creators earning globally
              </p>
            </motion.div>
          </motion.div>

          {/* Right Side - Bento Grid */}
          <motion.div
            className="grid grid-cols-2 gap-5"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Card 1 - Map */}
            <motion.div
              variants={cardVariants}
              className="bento-card bg-primary text-primary-foreground"
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              <Globe className="w-10 h-10 mb-4" />
              <p className="text-3xl font-bold">150+</p>
              <p className="text-primary-foreground/80 text-sm">Countries supported</p>
            </motion.div>

            {/* Card 2 - Currency Exchange */}
            <motion.div
              variants={cardVariants}
              className="bento-card"
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              <ArrowRightLeft className="w-8 h-8 mb-4 text-accent" />
              <div className="flex items-center gap-2 text-2xl font-bold">
                <span>USD</span>
                <span className="text-accent">→</span>
                <span>{country.currency}</span>
              </div>
              <p className="text-muted-foreground text-sm mt-1">Auto-convert prices</p>
            </motion.div>

            {/* Card 3 - Payout Notification (Wide) */}
            <motion.div
              variants={cardVariants}
              className="bento-card col-span-2 bg-accent text-accent-foreground"
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent-foreground/20 rounded-2xl flex items-center justify-center">
                  <Bell className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold">You received a payment</p>
                  <p className="text-3xl font-bold mt-1">{country.currencySymbol}4,500</p>
                  <p className="text-accent-foreground/80 text-sm mt-1">From a fan in Delhi • Just now</p>
                </div>
              </div>
            </motion.div>

            {/* Card 4 - Stats */}
            <motion.div
              variants={cardVariants}
              className="bento-card col-span-2 bg-secondary"
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                    <Zap className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold">PPP Active</p>
                    <p className="text-sm text-muted-foreground">Automatic fair pricing</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-accent">+47%</p>
                  <p className="text-sm text-muted-foreground">More conversions</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-xs text-muted-foreground font-medium">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
