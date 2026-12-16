import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const popularScents = [
  {
    name: "Velvet Oud",
    price: "$185",
    img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1000&auto=format&fit=crop",
  },
  {
    name: "Noir Jasmine",
    price: "$160",
    img: "https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?q=80&w=1000&auto=format&fit=crop",
  },
  {
    name: "Royal Amber",
    price: "$145",
    img: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=1000&auto=format&fit=crop",
  },
];

const HeroSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden"
    >
      
      {/* Background with Parallax Effect */}
      <motion.div style={{ y: yBg }} className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1587017539504-67cfbddac569?q=80&w=2070&auto=format&fit=crop"
          alt="Luxury perfume cinematic background"
          className="h-full w-full object-cover scale-110"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-white" />
      </motion.div>

      {/* Main Content */}
      <div className="container relative z-10 mx-auto px-6 pt-32">
        <motion.div 
          style={{ opacity: opacityText }}
          className="flex flex-col items-center text-center max-w-5xl mx-auto"
        >
          {/* Luxury Badge */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-md px-6 py-2 shadow-2xl">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37] animate-pulse" />
              <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-white">Luxury & Premium</span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 40 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-8 font-serif text-5xl md:text-7xl lg:text-8xl font-light text-white leading-[1.1] drop-shadow-2xl"
          >
            Jasmine Delta <br />
            <span className="italic text-[#D4AF37] font-medium">Signature Luxury</span>
          </motion.h1>

          {/* Description */}
          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ duration: 1, delay: 0.5 }}
            className="mb-12 max-w-xl text-lg font-light text-white/90 leading-relaxed drop-shadow-md"
          >
            A couture fragrance destination crafted for elegant clients who demand
            unforgettable first impressions, premium ingredients, and timeless style.
          </motion.p>

          {/* CTA Button */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8 }}>
            <Button
              asChild
              className="group rounded-full bg-[#D4AF37] hover:bg-white px-12 py-7 text-xs tracking-[0.2em] uppercase text-black shadow-2xl transition-all"
            >
              <a href="#collections" className="flex items-center">
                Shop Signature Collection
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-2" />
              </a>
            </Button>
          </motion.div>

          {/* Popular Scents Widget */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-20 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl"
          >
            <p className="text-[9px] font-bold tracking-[0.4em] uppercase text-white/60 mb-6">Most Loved Now</p>
            <div className="flex flex-wrap justify-center gap-12">
              {popularScents.map((scent) => (
                <div key={scent.name} className="flex items-center gap-4 group cursor-pointer">
                  <div className="h-16 w-16 rounded-2xl overflow-hidden border border-white/10 shadow-xl group-hover:border-[#D4AF37] transition-all">
                    <img 
                      src={scent.img} 
                      alt={scent.name} 
                      className="h-full w-full object-cover group-hover:scale-125 transition-transform duration-700" 
                      onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/150?text=Perfume"; }}
                    />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-white">{scent.name}</p>
                    <p className="text-[10px] text-[#D4AF37] font-medium">{scent.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Ticker Bottom */}
      <div className="absolute bottom-0 left-0 right-0 bg-black/40 backdrop-blur-md border-t border-white/10 py-5">
        <div className="flex whitespace-nowrap overflow-hidden">
          <div className="flex animate-marquee">
            {[...Array(6)].map((_, i) => (
              <span key={i} className="mx-12 text-[10px] font-bold tracking-[0.5em] uppercase text-white/30 italic">
                ✦ Jasmine Delta ✦ Haute Perfumery ✦ Modern Elegance ✦ Client-Winning Design
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;