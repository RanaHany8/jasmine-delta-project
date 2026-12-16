import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

import craftingImg from "@/assets/crafting-process.jpg";

const CraftedWithIntention = () => {
  return (
    <section id="our-story" className="py-28 bg-champagne-gradient">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-gold mb-3">Our Philosophy</p>
          <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-light text-foreground">
            Crafted with <span className="italic text-gradient-gold">Intention</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="rounded-[2rem] overflow-hidden shadow-elevated">
              <img
                src={craftingImg}
                alt="Artisan perfumer carefully selecting rose petals for distillation"
                className="w-full h-[450px] object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                width={800}
                height={450}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <Button variant="gold" size="sm" className="rounded-squircle">
                  <Play className="h-3.5 w-3.5 mr-1" />
                  Watch the Process
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Story text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-muted-foreground leading-relaxed mb-6">
              At Jasmine Delta, every fragrance is a labor of love - a dialogue between nature
              and artistry. Our master perfumers travel the world seeking the rarest 
              botanicals, from the jasmine fields of Grasse to the sandalwood forests 
              of Mysore.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Each creation undergoes over 200 iterations before it earns the Jasmine Delta
              name. We believe that true luxury lies not in excess, but in the quiet 
              perfection of carefully chosen ingredients, blended with patience and 
              reverence for tradition.
            </p>

            {/* Meet the Nose */}
            <div className="border border-gold/20 rounded-2xl p-6 bg-background/50">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-3">
                Meet the Nose
              </p>
              <h3 className="font-serif-display text-xl text-foreground mb-2">
                Isabelle Moreau
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                With three decades of experience and a legacy spanning four generations 
                of French parfumeurs, Isabelle brings an unparalleled sensitivity to 
                every composition. Her philosophy: "A fragrance should tell a story 
                without words."
              </p>
              <Button variant="ghost" size="sm" className="text-gold hover:text-gold hover:bg-gold/10">
                <Play className="h-3.5 w-3.5 mr-1" />
                Watch Her Story
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CraftedWithIntention;
