import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import ingredientsImg from "@/assets/ingredients.jpg";

const ingredients = [
  {
    name: "Citrus",
    subtitle: "Sicilian Bergamot & Persian Lime",
    description: "Hand-harvested from sun-drenched groves along the Mediterranean coast, our citrus oils capture the effervescent joy of golden mornings. Cold-pressed within hours of picking to preserve their vibrant, sparkling character.",
    origin: "Sicily, Italy & Fars Province, Iran",
    color: "bg-gradient-to-br from-mint-soft to-vanilla",
    accent: "text-mint",
    borderColor: "border-mint/30",
  },
  {
    name: "Rose",
    subtitle: "Damask Rose de Mai",
    description: "From the ancient rose fields of Grasse, each bloom is gathered at dawn when the petals hold the highest concentration of essential oils. It takes over 10,000 roses to produce a single ounce of our precious rose absolute.",
    origin: "Grasse, France",
    color: "bg-gradient-to-br from-coral-soft to-lavender-soft",
    accent: "text-coral",
    borderColor: "border-coral/30",
  },
  {
    name: "Sandalwood",
    subtitle: "Mysore Sandalwood & White Musk",
    description: "Sustainably sourced from century-old forests in Karnataka, our sandalwood is steam-distilled to release its warm, creamy essence. Each log is carefully selected and aged for a minimum of 30 years before extraction.",
    origin: "Karnataka, India",
    color: "bg-gradient-to-br from-vanilla to-secondary",
    accent: "text-gold",
    borderColor: "border-gold/30",
  },
];

const ArtOfScent = () => {
  const [selectedIngredient, setSelectedIngredient] = useState<number | null>(null);

  return (
    <section id="ingredients" className="py-28 bg-mint-gradient">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-mint mb-3">Ingredients</p>
          <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-light text-foreground">
            The Art of <span className="italic text-gradient-gold">Scent</span>
          </h2>
          <p className="mt-4 max-w-lg mx-auto text-sm text-muted-foreground leading-relaxed">
            Every Jasmine Delta fragrance begins with the world's finest raw ingredients,
            sourced directly from artisan growers and master distillers.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          {/* Ingredients image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src={ingredientsImg}
              alt="Luxury perfume ingredients - citrus, roses, sandalwood on marble"
              className="rounded-[2rem] shadow-elevated w-full"
              loading="lazy"
              width={600}
              height={600}
            />
          </motion.div>

          {/* Ingredient cards */}
          <div className="space-y-4">
            {ingredients.map((ing, i) => (
              <motion.div
                key={ing.name}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                onClick={() => setSelectedIngredient(selectedIngredient === i ? null : i)}
                className={`${ing.color} border ${ing.borderColor} rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:shadow-card`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className={`font-serif-display text-2xl ${ing.accent}`}>{ing.name}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{ing.subtitle}</p>
                  </div>
                  <span className="text-xs tracking-[0.1em] uppercase text-muted-foreground">
                    {selectedIngredient === i ? "Close" : "Discover"}
                  </span>
                </div>

                <AnimatePresence>
                  {selectedIngredient === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 mt-4 border-t border-border/50">
                        <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                          {ing.description}
                        </p>
                        <p className="text-xs text-gold font-medium">
                          Origin: {ing.origin}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArtOfScent;
