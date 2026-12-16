import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

import bottleBelle from "@/assets/bottle-florea-belle.jpg";
import bottleLuxe from "@/assets/bottle-eau-de-luxe.jpg";
import bottleMystique from "@/assets/bottle-amber-mystique.jpg";
import bottleBloom from "@/assets/bottle-aura-bloom.jpg";

const collections = [
  {
    name: "Eau de Luxe",
    tagline: "A serene oceanic symphony",
    price: "From $160",
    rating: 4.9,
    notes: "Jasmine · Sea Salt · Driftwood",
    image: bottleLuxe,
    bgClass: "bg-gradient-to-br from-sapphire/20 via-background to-lavender-soft",
  },
  {
    name: "Rose Eclipse",
    tagline: "Sun-kissed floral radiance",
    price: "From $145",
    rating: 4.8,
    notes: "Rose · Peony · Vanilla",
    image: bottleBelle,
    bgClass: "bg-gradient-to-br from-coral-soft via-background to-vanilla",
  },
  {
    name: "Amber Mystique",
    tagline: "Enigmatic desert twilight",
    price: "From $185",
    rating: 4.9,
    notes: "Amber · Oud · Saffron",
    image: bottleMystique,
    bgClass: "bg-gradient-to-br from-indigo-deep/10 via-background to-lavender-soft",
  },
  {
    name: "Aura Bloom",
    tagline: "Verdant forest vitality",
    price: "From $130",
    rating: 4.7,
    notes: "Bergamot · Green Tea · Cedar",
    image: bottleBloom,
    bgClass: "bg-gradient-to-br from-mint-soft via-background to-vanilla",
  },
];

const CollectionsCarousel = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % collections.length);
  const prev = () => setCurrent((c) => (c - 1 + collections.length) % collections.length);

  const item = collections[current];

  return (
    <section id="collections" className="py-28 bg-champagne-gradient">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-gold mb-3">Jasmine Delta Signature Scents</p>
          <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-light text-foreground">
            THE <span className="italic text-gradient-gold">COLLECTIONS</span>
          </h2>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Nav arrows */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 h-12 w-12 rounded-full border border-border bg-background/80 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-gold hover:text-primary-foreground hover:border-gold transition-all shadow-soft"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 h-12 w-12 rounded-full border border-border bg-background/80 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-gold hover:text-primary-foreground hover:border-gold transition-all shadow-soft"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5 }}
              className={`rounded-[2rem] overflow-hidden ${item.bgClass} shadow-elevated`}
            >
              <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12 items-center">
                {/* Image */}
                <div className="relative flex items-center justify-center">
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-72 h-72 md:w-80 md:h-80 object-cover rounded-3xl shadow-elevated"
                      loading="lazy"
                      width={320}
                      height={320}
                    />
                  </motion.div>
                </div>

                {/* Details */}
                <div className="text-center md:text-left">
                  <div className="flex items-center gap-1 justify-center md:justify-start mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
                    ))}
                    <span className="text-xs text-muted-foreground ml-1">{item.rating}</span>
                  </div>
                  <h3 className="font-serif-display text-3xl md:text-4xl font-light text-foreground mb-2">
                    {item.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-3">{item.tagline}</p>
                  <p className="text-xs tracking-[0.15em] uppercase text-gold mb-6">{item.notes}</p>
                  <p className="text-2xl font-serif-display text-foreground mb-6">{item.price}</p>
                  <Button
                    variant="gold-outline"
                    size="lg"
                    className="rounded-squircle hover:scale-105 transition-transform"
                  >
                    View Details
                  </Button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="flex items-center justify-center gap-3 mt-8">
            {collections.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current ? "w-8 bg-gold" : "w-2 bg-border hover:bg-gold/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CollectionsCarousel;
