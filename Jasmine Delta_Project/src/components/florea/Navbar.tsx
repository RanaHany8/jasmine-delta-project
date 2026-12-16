import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X, ShoppingBag, Search } from "lucide-react";

const PromotionalBar = () => {
  const items = [
    "JASMINE DELTA - LUXURY PERFUME HOUSE",
    "LIMITED EDITION DISCOVERY KITS",
    "FREE EXPRESS SHIPPING OVER $120",
    "MASTER BLENDED SIGNATURE SCENTS",
    "VIP EARLY ACCESS FOR NEW DROPS",
  ];

  return (
    <div className="bg-black text-gold py-2.5 overflow-hidden relative border-b border-gold/10">
      <div className="animate-ticker flex whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="mx-10 text-[10px] font-bold tracking-[0.3em] uppercase">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Collections", href: "#collections" },
  { label: "Moments", href: "#moments" },
  { label: "Bestsellers", href: "#bestsellers" },
  { label: "Ingredients", href: "#ingredients" },
  { label: "Our Story", href: "#our-story" },
  { label: "HG", href: "#hg" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <PromotionalBar />
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`transition-all duration-700 ${
          scrolled ? "bg-white/80 backdrop-blur-lg shadow-lg py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between px-8">
          {/* Logo */}
          <a href="#home" className="group">
            <span className="font-serif-display text-2xl font-light tracking-[0.2em] text-foreground uppercase">
              Jasmine <span className="text-gold font-medium">Delta</span>
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-12 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[10px] font-bold tracking-[0.2em] uppercase text-foreground/70 hover:text-gold transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Icons & VIP Button */}
          <div className="hidden items-center gap-6 md:flex">
            <Search className="h-4 w-4 cursor-pointer hover:text-gold transition-colors" />
            <div className="relative cursor-pointer group">
              <ShoppingBag className="h-4 w-4 group-hover:text-gold transition-colors" />
              <span className="absolute -top-2 -right-2 h-4 w-4 rounded-full bg-gold text-[8px] font-bold text-black flex items-center justify-center">2</span>
            </div>
            <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-white rounded-full px-6 text-[10px] tracking-widest uppercase">
              VIP Club
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
        {mobileOpen && (
          <div className="border-t border-gold/15 bg-white/95 px-6 py-5 backdrop-blur md:hidden">
            <div className="grid grid-cols-2 gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-border/60 px-3 py-2 text-center text-[10px] font-bold tracking-[0.2em] uppercase text-foreground/80 transition-colors hover:border-gold/40 hover:text-gold"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </motion.nav>
    </header>
  );
};

export default Navbar;

