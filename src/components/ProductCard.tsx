import { ShoppingCart, Palette, Video, BookOpen, Package, Layout, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Product } from "@/lib/products";
import { Country, calculateLocalPrice } from "@/lib/countries";

interface ProductCardProps {
  product: Product;
  country: Country;
  index: number;
}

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

const ProductCard = ({ product, country, index }: ProductCardProps) => {
  const { original, local, hasPPP } = calculateLocalPrice(product.priceUSD, country);
  
  const style = categoryStyles[product.category] || categoryStyles.Design;
  const IconComponent = style.icon;

  const meshOverlays = [
    "radial-gradient(ellipse at 20% 30%, rgba(255, 255, 255, 0.1) 0%, transparent 50%), radial-gradient(ellipse at 80% 70%, rgba(255, 255, 255, 0.05) 0%, transparent 50%)",
    "radial-gradient(ellipse at 70% 20%, rgba(255, 255, 255, 0.08) 0%, transparent 50%), radial-gradient(ellipse at 30% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)",
    "radial-gradient(ellipse at 50% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 40%), radial-gradient(ellipse at 80% 20%, rgba(255, 255, 255, 0.06) 0%, transparent 50%)",
  ];

  return (
    <motion.div 
      className="card-brutal overflow-hidden group"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      whileHover={{ y: -8 }}
    >
      <Link to={`/product/${product.id}`}>
        {/* Premium Gradient Cover with Icon */}
        <div className={`aspect-[4/3] relative overflow-hidden ${style.gradient}`}>
          {/* Mesh gradient overlay */}
          <div 
            className="absolute inset-0"
            style={{ background: meshOverlays[index % meshOverlays.length] }}
          />
          
          {/* Subtle noise texture */}
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }} />

          {/* Centered Icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <IconComponent className="w-16 h-16 text-white/80" strokeWidth={1.5} />
          </div>
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4 z-10">
            <span className="bg-background/90 backdrop-blur-sm text-foreground text-xs font-semibold px-3 py-1 rounded-full">
              {product.category}
            </span>
          </div>

          {/* PPP Badge */}
          {hasPPP && (
            <div className="absolute top-4 right-4 z-10">
              <span className="badge-ppp">
                PPP Discount
              </span>
            </div>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="p-6 space-y-4">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">
            {product.title}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2">
            {product.description}
          </p>
        </Link>

        {/* Pricing */}
        <div className="flex items-end justify-between">
          <div className="space-y-1">
            {hasPPP && (
              <p className="price-original">{original}</p>
            )}
            <p className="price-local">{local}</p>
          </div>
          
          <Link 
            to={`/product/${product.id}`}
            className="w-12 h-12 bg-primary text-primary-foreground rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
          >
            <ShoppingCart className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
