import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Star, ShoppingBag } from "lucide-react";

import bottleBelle from "@/assets/bottle-florea-belle.jpg";
import bottleLuxe from "@/assets/bottle-eau-de-luxe.jpg";
import bottleMystique from "@/assets/bottle-amber-mystique.jpg";
import bottleBloom from "@/assets/bottle-aura-bloom.jpg";

const products = [
  {
    name: "Rose Veil",
    price: "$145",
    rating: 4.9,
    reviews: 2847,
    notes: "Rose · Peony · Vanilla",
    image: bottleBelle,
    review: '"This scent is pure sunshine in a bottle. I get compliments every single day." — Amara K.',
  },
  {
    name: "Eau de Luxe",
    price: "$160",
    rating: 4.8,
    reviews: 1923,
    notes: "Jasmine · Sea Salt · Driftwood",
    image: bottleLuxe,
    review: '"Bold yet refined. It\'s become my signature scent for important meetings." — James L.',
  },
  {
    name: "Amber Mystique",
    price: "$185",
    rating: 4.9,
    reviews: 3102,
    notes: "Amber · Oud · Saffron",
    image: bottleMystique,
    review: '"Mysterious and captivating. Every evening feels like an event." — Sofia R.',
  },
  {
    name: "Aura Bloom",
    price: "$130",
    rating: 4.7,
    reviews: 1456,
    notes: "Bergamot · Green Tea · Cedar",
    image: bottleBloom,
    review: '"Fresh, clean, and utterly addictive. Perfect for everyday luxury." — Chen W.',
  },
];

const MostLovedScents = () => {
  return (
    <section id="bestsellers" className="py-28 bg-coral-gradient">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-coral mb-3">Jasmine Delta Bestsellers</p>
          <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-light text-foreground">
            Most <span className="italic text-gradient-lavender">Loved</span> Scents
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group bg-background rounded-[1.5rem] overflow-hidden shadow-card hover:shadow-elevated transition-all duration-500"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-64">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  width={400}
                  height={400}
                />
                <div className="absolute top-3 right-3 bg-background/80 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                  <Star className="h-3 w-3 fill-gold text-gold" />
                  <span className="text-xs font-semibold text-foreground">{product.rating}</span>
                </div>
              </div>

              {/* Details */}
              <div className="p-5">
                <h3 className="font-serif-display text-xl text-foreground mb-1">{product.name}</h3>
                <p className="text-[10px] tracking-[0.15em] uppercase text-gold mb-2">{product.notes}</p>
                <p className="text-xs text-muted-foreground italic mb-4 line-clamp-2">{product.review}</p>
                <div className="flex items-center justify-between">
                  <span className="font-serif-display text-lg text-foreground">{product.price}</span>
                  <Button variant="gold" size="sm" className="rounded-squircle">
                    <ShoppingBag className="h-3.5 w-3.5 mr-1" />
                    Shop Now
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MostLovedScents;
