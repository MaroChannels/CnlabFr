import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { products, categories, brands } from "@/data/products";
import ProductCard from "./ProductCard";

const Shop = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 150]);
  const [showFilters, setShowFilters] = useState(false);
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const [favoritesVersion, setFavoritesVersion] = useState(0);

  // Listen for favorites changes
  useEffect(() => {
    const handleFavoritesChange = () => {
      setFavoritesVersion(v => v + 1);
    };
    window.addEventListener("favorites-changed", handleFavoritesChange);
    return () => window.removeEventListener("favorites-changed", handleFavoritesChange);
  }, []);

  const filteredProducts = useMemo(() => {
    let result = products;

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    // Filter by category
    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Filter by brand
    if (selectedBrand) {
      result = result.filter((p) => {
        const tagStr = p.tags.join(" ").toLowerCase();
        const brandLower = selectedBrand.toLowerCase();
        return tagStr.includes(brandLower.split(" ")[0].replace(".", ""));
      });
    }

    // Filter by price
    result = result.filter((p) => {
      const price = parseFloat(p.price.replace("€", "").replace(",", ".")) || 0;
      return price >= priceRange[0] && price <= priceRange[1];
    });

    // Filter by favorites
    if (showOnlyFavorites) {
      const favorites = JSON.parse(localStorage.getItem("cnlab-favorites") || "[]");
      result = result.filter((p) => favorites.includes(p.id));
    }

    return result;
  }, [searchQuery, selectedCategory, selectedBrand, priceRange, showOnlyFavorites, favoritesVersion]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory(null);
    setSelectedBrand(null);
    setPriceRange([0, 150]);
    setShowOnlyFavorites(false);
  };

  const hasActiveFilters = searchQuery || selectedCategory || selectedBrand || showOnlyFavorites || priceRange[0] > 0 || priceRange[1] < 150;

  return (
    <section id="shop" className="py-20 px-4 relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cnlab-blue/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Boutique</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Explorez notre sélection premium de {products.length} articles soigneusement choisis
          </p>
        </motion.div>

        {/* Search and filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search input */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Rechercher un article, une marque, un tag..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-muted/30 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Filter toggle button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-6 py-3 rounded-xl flex items-center gap-2 font-medium transition-all ${
                showFilters || hasActiveFilters
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted/30 border border-border hover:border-primary"
              }`}
            >
              <SlidersHorizontal className="w-5 h-5" />
              Filtres
              {hasActiveFilters && (
                <span className="ml-1 px-2 py-0.5 text-xs rounded-full bg-secondary">
                  {[selectedCategory, selectedBrand, showOnlyFavorites, priceRange[0] > 0 || priceRange[1] < 150].filter(Boolean).length + (searchQuery ? 1 : 0)}
                </span>
              )}
            </button>
          </div>

          {/* Filters panel */}
          <motion.div
            initial={false}
            animate={{ height: showFilters ? "auto" : 0, opacity: showFilters ? 1 : 0 }}
            className="overflow-hidden"
          >
            <div className="pt-6 pb-2">
              <div className="glass rounded-xl p-6 border border-border/50">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Categories */}
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-3">
                      Catégorie
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                          className={`px-3 py-1.5 text-sm rounded-lg transition-all ${
                            selectedCategory === cat
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Brands */}
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-3">
                      Marque
                    </label>
                    <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto scrollbar-hide">
                      {brands.map((brand) => (
                        <button
                          key={brand}
                          onClick={() => setSelectedBrand(selectedBrand === brand ? null : brand)}
                          className={`px-3 py-1.5 text-sm rounded-lg transition-all ${
                            selectedBrand === brand
                              ? "bg-secondary text-secondary-foreground"
                              : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {brand}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price range */}
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-3">
                      Prix: {priceRange[0]}€ - {priceRange[1]}€
                    </label>
                    <div className="space-y-2">
                      <input
                        type="range"
                        min="0"
                        max="150"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                        className="w-full accent-primary"
                      />
                      <input
                        type="range"
                        min="0"
                        max="150"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                        className="w-full accent-secondary"
                      />
                    </div>
                  </div>

                  {/* Quick filters */}
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-3">
                      Options
                    </label>
                    <div className="space-y-2">
                      <button
                        onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
                        className={`w-full px-3 py-1.5 text-sm rounded-lg text-left transition-all ${
                          showOnlyFavorites
                            ? "bg-cnlab-red/20 text-cnlab-red border border-cnlab-red/50"
                            : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        ❤️ Mes favoris
                      </button>
                      <button
                        onClick={clearFilters}
                        className="w-full px-3 py-1.5 text-sm rounded-lg bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
                      >
                        ✕ Effacer les filtres
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Results count */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm text-muted-foreground mb-6"
        >
          {filteredProducts.length} article{filteredProducts.length > 1 ? "s" : ""} trouvé{filteredProducts.length > 1 ? "s" : ""}
        </motion.p>

        {/* Products grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2">Aucun article trouvé</h3>
            <p className="text-muted-foreground mb-4">
              Essayez de modifier vos filtres ou votre recherche
            </p>
            <button
              onClick={clearFilters}
              className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              Réinitialiser les filtres
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Shop;
