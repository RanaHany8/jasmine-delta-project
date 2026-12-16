import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, ShieldCheck, HeartPulse, Palette, Star } from "lucide-react";

/**
 * Fragrance Journey Data
 * Added 'image' field for professional visual representation
 */
const perfumePersonaSteps = [
  {
    id: "lifestyle",
    icon: <HeartPulse className="w-5 h-5" />,
    title: "The Lifestyle",
    label: "Define your daily ritual and the moods that move you.",
    image: "https://images.unsplash.com/photo-1592914610354-fd354ea45e48?auto=format&fit=crop&q=80&w=800", // Luxury interior/lifestyle
    delay: 0.2
  },
  {
    id: "scent",
    icon: <Palette className="w-5 h-5" />,
    title: "The Palette",
    label: "Select the raw botanical families that resonate with your soul.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVoJRiXnUKH1tuSWJahA6WeF2aHP5QKPDe_w&s", // Botanical/Ingredients
    delay: 0.4
  },
  {
    id: "match",
    icon: <Star className="w-5 h-5" />,
    title: "The Signature",
    label: "Reveal the Jasmine Delta masterpiece crafted for your essence.",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800", // Elegant Perfume Bottle
    delay: 0.6
  }
];

const pageTransition = {
  duration: 1,
  ease: [0.22, 1, 0.36, 1] as const,
};

const Test = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col items-center justify-center relative overflow-hidden font-sans">
      
      {/* PROFESSIONAL BACKGROUND */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="absolute top-[-20%] right-[-10%] w-[70rem] h-[70rem] rounded-full bg-[#A2D2D2]/10 blur-[150px]" 
        />
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      <div className="container max-w-6xl px-6 relative z-10 text-center flex flex-col items-center justify-center py-20 space-y-16">
        
        {/* HEADER SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={pageTransition}
          className="space-y-6"
        >
          <div className="mx-auto flex items-center justify-center gap-3">
            <Sparkles className="h-4 w-4 text-[#D4AF37] animate-pulse" />
            <span className="text-[10px] font-bold tracking-[0.6em] uppercase text-[#D4AF37]">
              The Scent Architect
            </span>
          </div>

          <h1 className="font-serif text-5xl md:text-7xl font-extralight leading-tight">
            Discover Your <br />
            <span className="italic text-[#A2D2D2]">Perfume Persona</span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg md:text-xl font-light text-white/50 leading-relaxed">
            A sensory journey designed with molecular precision to define your unique olfactory signature, where luxury ingredients meet the art of high-perfumery.
          </p>
        </motion.div>

        {/* VISUAL STEP CARDS */}
        <div className="grid md:grid-cols-3 gap-8 w-full">
          {perfumePersonaSteps.map((step) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: step.delay }}
              whileHover={{ y: -10 }}
              className="group relative flex flex-col items-center rounded-[2.5rem] border border-white/5 bg-white/[0.02] overflow-hidden shadow-2xl transition-all duration-500"
            >
              {/* IMAGE HEADER */}
              <div className="w-full h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] to-transparent z-10" />
                <img 
                  src={step.image} 
                  alt={step.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-80"
                />
                <div className="absolute top-6 left-6 z-20 w-10 h-10 rounded-full border border-white/20 backdrop-blur-md flex items-center justify-center text-[#D4AF37] group-hover:bg-[#A2D2D2] group-hover:text-black group-hover:border-transparent transition-all duration-500">
                  {step.icon}
                </div>
              </div>

              {/* CARD CONTENT */}
              <div className="p-8 pt-2 relative z-20 text-center">
                <h3 className="text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase mb-3">{step.title}</h3>
                <p className="text-white/50 font-light text-sm leading-relaxed group-hover:text-white/80 transition-colors">
                  {step.label}
                </p>
              </div>

              {/* Subtle top border glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />
            </motion.div>
          ))}
        </div>

        {/* CALL TO ACTION */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col md:flex-row gap-6 justify-center items-center pt-8"
        >
          <Button asChild className="h-16 px-12 rounded-full bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 transition-all duration-500 text-sm tracking-widest uppercase font-bold shadow-[0_0_30px_rgba(212,175,55,0.2)]">
            <Link to="/quiz" className="flex items-center gap-3">
              Start Assessment <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
          
          <Button asChild variant="outline" className="h-16 px-12 rounded-full border-white/10 text-white/60 hover:text-white hover:bg-white/5 transition-all duration-500 text-sm tracking-widest uppercase font-light">
            <Link to="/">Back to Landing</Link>
          </Button>
        </motion.div>
      </div>

      {/* TRUST FOOTER */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center text-white/30 text-[10px] tracking-[0.2em] uppercase font-light pointer-events-none w-full">
        <div className="flex items-center gap-6 justify-center mb-2">
            <div className="flex items-center gap-2">
                <ShieldCheck className="h-3 w-3" />
                <span>Privacy Guaranteed</span>
            </div>
            <div className="w-[1px] h-3 bg-white/10" />
            <span>2 Minute Experience</span>
        </div>
      </div>
    </div>
  );
};

export default Test;