import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Scale, Heart } from "lucide-react";
import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  index: number;
}

const ProductCard = ({ product, index }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(() => {
    const favorites = JSON.parse(localStorage.getItem("cnlab-favorites") || "[]");
    return favorites.includes(product.id);
  });
  const [imageError, setImageError] = useState(false);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const favorites = JSON.parse(localStorage.getItem("cnlab-favorites") || "[]");
    let newFavorites;
    if (isFavorite) {
      newFavorites = favorites.filter((id: string) => id !== product.id);
    } else {
      newFavorites = [...favorites, product.id];
    }
    localStorage.setItem("cnlab-favorites", JSON.stringify(newFavorites));
    setIsFavorite(!isFavorite);
    // Dispatch event to notify other components
    window.dispatchEvent(new CustomEvent("favorites-changed"));
  };

  const handleBuy = () => {
    window.open(product.url, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="card-3d"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="card-3d-inner group relative h-full rounded-xl overflow-hidden glass border border-border/50 hover:border-primary/50 transition-all duration-300">
        {/* Favorite button */}
        <button
          onClick={toggleFavorite}
          className="absolute top-3 right-3 z-20 p-2 rounded-full glass hover:bg-muted transition-colors"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isFavorite ? "fill-cnlab-red text-cnlab-red" : "text-foreground"
            }`}
          />
        </button>

        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-muted/30">
          <motion.img
            src={imageError ? "/placeholder.svg" : product.thumb}
            alt={product.title}
            className="w-full h-full object-cover"
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.4 }}
            onError={() => setImageError(true)}
          />
          
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Category badge */}
          <span className="inline-block px-2 py-0.5 text-xs font-medium rounded-full bg-primary/10 text-primary mb-2">
            {product.category}
          </span>

          {/* Title */}
          <h3 className="font-semibold text-foreground line-clamp-2 mb-3 group-hover:text-primary transition-colors">
            {product.title}
          </h3>

          {/* Price and weight */}
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-gradient">
              {product.price}
            </span>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Scale className="w-3 h-3" />
              {product.weight}
            </div>
          </div>

          {/* Tags */}
          <div className="mt-3 flex flex-wrap gap-1">
            {product.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-[10px] rounded-full bg-muted/50 text-muted-foreground"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Buy button - always visible */}
          <button
            onClick={handleBuy}
            className="mt-4 w-full py-2.5 bg-gradient-primary rounded-lg font-semibold text-foreground flex items-center justify-center gap-2 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/25 transition-all duration-200"
          >
            Acheter maintenant
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>

        {/* Glow effect on hover */}
        <motion.div
          className="absolute inset-0 pointer-events-none rounded-xl"
          animate={{
            boxShadow: isHovered
              ? "inset 0 0 30px rgba(0, 71, 255, 0.1), 0 0 30px rgba(0, 71, 255, 0.1)"
              : "inset 0 0 0 transparent, 0 0 0 transparent",
          }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.div>
  );
};

export default ProductCard;
