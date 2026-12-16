import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

import heroImg from "@/assets/hero-garden.jpg";
import bottleLuxe from "@/assets/bottle-eau-de-luxe.jpg";
import bottleMystique from "@/assets/bottle-amber-mystique.jpg";

const hgCards = [
  {
    title: "Haute Garden",
    text: "Luminous floral trails designed for elegant daytime presence.",
    image: heroImg,
  },
  {
    title: "Golden Hour",
    text: "Warm amber accords for premium evening sophistication.",
    image: bottleLuxe,
  },
  {
    title: "Hidden Gem",
    text: "A niche blend with velvet woods and soft musky depth.",
    image: bottleMystique,
  },
];

const HGSection = () => {
  return (
    <section id="hg" className="bg-lavender-gradient py-28">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            HG Experience
          </p>
          <h2 className="font-serif-display text-4xl font-light text-foreground sm:text-5xl lg:text-6xl">
            Jasmine Delta <span className="text-gradient-gold italic">HG Signature</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            An immersive highlight zone with premium visuals and smooth motion crafted to impress your client from first scroll to final CTA.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {hgCards.map((card, i) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group overflow-hidden rounded-[2rem] border border-border/50 bg-background shadow-card transition-all duration-500 hover:shadow-elevated"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent" />
                <Sparkles className="absolute right-4 top-4 h-4 w-4 text-gold" />
              </div>
              <div className="p-6">
                <h3 className="font-serif-display text-2xl text-foreground">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
                <Button asChild variant="gold-outline" className="mt-5 w-full rounded-full">
                  <a href="#contact">Book Brand Consultation</a>
                </Button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HGSection;
