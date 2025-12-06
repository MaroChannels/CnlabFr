import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import cnlabLogo from "@/assets/cnlab-logo.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass border-b border-border/50" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => scrollTo("home")}
            className="flex items-center gap-2 group"
          >
            <img
              src={cnlabLogo}
              alt="Cnlab"
              className="w-10 h-10 group-hover:scale-110 transition-transform"
            />
            <span className="text-xl font-bold">
              <span className="text-gradient">Cnlab</span>
              <span className="text-foreground">Fr</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollTo("home")}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Accueil
            </button>
            <button
              onClick={() => scrollTo("shop")}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Boutique
            </button>
            <button
              onClick={() => scrollTo("shop")}
              className="px-5 py-2 bg-gradient-primary rounded-full font-medium text-foreground hover:scale-105 transition-transform"
            >
              Explorer
            </button>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-foreground"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={{
          height: isMobileMenuOpen ? "auto" : 0,
          opacity: isMobileMenuOpen ? 1 : 0,
        }}
        className="md:hidden overflow-hidden glass border-t border-border/50"
      >
        <nav className="flex flex-col p-4 gap-4">
          <button
            onClick={() => scrollTo("home")}
            className="text-left py-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            Accueil
          </button>
          <button
            onClick={() => scrollTo("shop")}
            className="text-left py-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            Boutique
          </button>
          <button
            onClick={() => scrollTo("shop")}
            className="px-5 py-2 bg-gradient-primary rounded-full font-medium text-foreground text-center"
          >
            Explorer
          </button>
        </nav>
      </motion.div>
    </motion.header>
  );
};

export default Header;
