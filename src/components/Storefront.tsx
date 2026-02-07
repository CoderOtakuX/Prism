"use client";

import { motion } from "framer-motion";
import { mockProducts } from "@/lib/products";
import { Country } from "@/lib/countries";
import ProductCard from "./ProductCard";

interface StorefrontProps {
  country: Country;
}

const Storefront = ({ country }: StorefrontProps) => {
  return (
    <section id="products-grid" className="py-20 px-4 md:px-8 bg-secondary/50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16 space-y-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block bg-primary/10 text-primary font-semibold text-sm px-4 py-2 rounded-full">
            Digital Products
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Shop the Collection
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Prices automatically adjusted for your region.
            {country.pppFactor < 1 && (
              <span className="text-accent font-medium"> Fair pricing active for {country.name}!</span>
            )}
          </p>
        </motion.div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {mockProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              country={country}
              index={index}
            />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <button className="btn-outline text-lg">
            View All Products
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Storefront;
