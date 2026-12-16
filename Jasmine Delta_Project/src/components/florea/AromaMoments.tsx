import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Droplets, Wind, Stars } from "lucide-react";

const fragranceLayers = [
  {
    id: "top",
    img: "https://cdn11.bigcommerce.com/s-ilgxsy4t82/images/stencil/1280x1280/products/289734/904159/GC_solarjasmine_EDP_1__50811.1721796988.jpg?c=1&imbypass=on",
    title: "Top Notes: Solar Jasmine",
    subtitle: "The Luminous Start",
    desc: "The ethereal first encounter; a radiant burst of hand-picked Jasmine Sambac and citrus zest that defines the opening silhouette.",
    accent: "#D4AF37",
  },
  {
    id: "heart",
    img: "https://m.media-amazon.com/images/I/71iMbKfRQ3L._AC_UF1000,1000_QL80_.jpg",
    title: "Heart Notes: Velvet Woods",
    subtitle: "The Soul of Delta",
    desc: "An architectural blend of Sandalwood and Atlas Cedar that provides lasting character and sophisticated warmth.",
    accent: "#8B4513",
  },
  {
    id: "base",
    img: "data:image/jpeg;base64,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",
    title: "Base Notes: Pure Ambergris",
    subtitle: "The Eternal Sillage",
    desc: "A carnal anchor of Rare Amber and Madagascan Vanilla that lingers on the skin as an unforgettable memory.",
    accent: "#2C3E50",
  },
];

const LuxuryPerfumeJourney = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#FAF9F6] py-24 selection:bg-[#D4AF37]/30">
      
      {/* 1. Interactive Background Spotlight */}
      <div 
        className="pointer-events-none fixed inset-0 z-0 opacity-40 transition-opacity duration-1000"
        style={{
          background: `radial-gradient(circle 600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(212, 175, 55, 0.15), transparent 80%)`,
        }}
      />

      {/* 2. Floating Background Decorations */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-[10%] text-[#D4AF37]/20"
        >
          <Droplets size={120} />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 30, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-40 right-[5%] text-[#D4AF37]/10"
        >
          <Wind size={200} />
        </motion.div>
      </div>

      <div className="container relative z-10 mx-auto px-6">
        
        {/* Header Section */}
        <div className="mb-32 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#D4AF37]/30 bg-white/50 px-6 py-2 backdrop-blur-md"
          >
            <Stars className="h-4 w-4 text-[#D4AF37]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#D4AF37]">
              Olfactory Masterpiece
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl md:text-8xl font-light tracking-tight text-[#1A1A1A] mb-8 leading-tight"
          >
            The Anatomy of <br />
            <span className="italic text-[#D4AF37]">Delta Scent</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mx-auto max-w-xl text-lg font-light leading-relaxed text-neutral-500"
          >
            A symphony of rare essences, crafted for those who speak the language of invisible elegance.
          </motion.p>
        </div>

        {/* Dynamic Cards Grid */}
        <div className="grid gap-12 md:grid-cols-3">
          <AnimatePresence>
            {fragranceLayers.map((layer, index) => (
              <motion.div
                key={layer.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                whileHover={{ y: -15 }}
                className="group relative"
              >
                {/* Image Showcase */}
                <div className="relative mb-8 overflow-hidden rounded-t-[10rem] rounded-b-[2rem] aspect-[4/5] shadow-2xl">
                  <motion.img
                    src={layer.img}
                    alt={layer.title}
                    className="h-full w-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  
                  {/* Floating badge */}
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 translate-y-10 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="rounded-full bg-white/20 px-6 py-2 backdrop-blur-xl border border-white/30 text-white text-[10px] tracking-widest uppercase">
                      Pure Essence
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="relative px-4 text-center">
                  <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.3em] text-[#D4AF37]">
                    {layer.subtitle}
                  </span>
                  <h3 className="mb-4 font-serif text-3xl text-[#1A1A1A]">
                    {layer.title}
                  </h3>
                  <div className="mx-auto mb-6 h-[1px] w-12 bg-[#D4AF37]/50 transition-all duration-500 group-hover:w-24" />
                  <p className="text-sm font-light leading-relaxed text-neutral-600">
                    {layer.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Global Footer CTA */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 flex flex-col items-center gap-8"
        >
          <div className="h-20 w-[1px] bg-gradient-to-b from-transparent via-[#D4AF37]/50 to-transparent" />
          
          <Button
            className="group relative overflow-hidden rounded-full bg-[#1A1A1A] px-12 py-8 text-white transition-all duration-500 hover:bg-[#D4AF37]"
          >
            <span className="relative z-10 flex items-center gap-3 text-lg font-light tracking-widest">
              DISCOVER THE COLLECTION
              <ArrowRight className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-2" />
            </span>
          </Button>
        </motion.div>
      </div>

      {/* Side Label - Fixed Error here by using Tailwind classes */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 hidden lg:block overflow-visible">
        <p className="text-[10px] font-bold tracking-[1em] uppercase text-[#D4AF37]/40 [writing-mode:vertical-rl] rotate-180">
          ESTABLISHED 2026 — CAIRO
        </p>
      </div>
    </section>
  );
};

export default LuxuryPerfumeJourney;