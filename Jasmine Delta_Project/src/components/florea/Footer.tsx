import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Mail, 
  MapPin, 
  Phone, 
  Instagram, 
  ArrowRight, 
  Sparkles, 
  Globe, 
  ShieldCheck 
} from "lucide-react";

/**
 * Transition definition with 'as const' to resolve 
 * Framer Motion TypeScript ease-type errors.
 */
const fadeUpTransition = {
  duration: 0.8,
  ease: [0.22, 1, 0.36, 1] as const,
};

const footerLinks = {
  Collections: [
    { label: "The Signature Series", href: "#collections" },
    { label: "Private Blend", href: "#collections" },
    { label: "Oud Essentials", href: "#bestsellers" },
    { label: "Discovery Sets", href: "#collections" },
  ],
  Experience: [
    { label: "Our Heritage", href: "#our-story" },
    { label: "The Art of Scent", href: "#ingredients" },
    { label: "Bespoke Consultation", href: "#moments" },
    { label: "HG Rewards", href: "#hg" },
  ],
  Concierge: [
    { label: "Shipping Policy", href: "#contact" },
    { label: "Return Rituals", href: "#contact" },
    { label: "Fragrance Care", href: "#contact" },
    { label: "Gift Concierge", href: "#contact" },
  ],
};

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#0A0A0A] text-white pt-24">
      {/* BACKGROUND AURA - Muted Turquoise & Gold Depth Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[5%] w-[40rem] h-[40rem] bg-[#A2D2D2]/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[30rem] h-[30rem] bg-[#D4AF37]/5 blur-[100px] rounded-full" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* TOP SECTION: QUIZ CTA WITH GLASSMORPHISM */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={fadeUpTransition}
          className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-white/[0.02] backdrop-blur-md p-12 md:p-20 text-center mb-24"
        >
          {/* Subtle top-border glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />
          
          <Sparkles className="h-6 w-6 text-[#D4AF37] mx-auto mb-6 animate-pulse" />
          <h3 className="font-serif text-4xl md:text-6xl font-extralight mb-6 leading-tight">
            Find Your <span className="italic text-[#A2D2D2]">Olfactory Identity</span>
          </h3>
          <p className="text-white/50 text-lg font-light max-w-xl mx-auto mb-10">
            Let our scent architects guide you to the fragrance that resonates with your soul.
          </p>
          
          <Button
            asChild
            className="h-14 px-10 rounded-full bg-transparent border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all duration-500 tracking-widest uppercase text-xs font-bold"
          >
            <Link to="/test" className="flex items-center gap-3">
              Begin the Journey
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>

        {/* MIDDLE SECTION: MAIN LINKS & BRAND IDENTITY */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-16 pb-20">
          
          {/* BRAND IDENTITY */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <span className="font-serif text-3xl tracking-[0.2em] uppercase">
                Jasmine <span className="text-[#D4AF37] font-light">Delta</span>
              </span>
              <p className="text-white/40 mt-6 text-sm leading-relaxed font-light max-w-sm">
                Established in the pursuit of botanical perfection. We craft artisan fragrances that transform the mundane into the monumental.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#D4AF37] transition-all">
                  <MapPin className="h-4 w-4 text-white/40 group-hover:text-[#D4AF37]" />
                </div>
                <span className="text-xs tracking-widest text-white/60 group-hover:text-white transition-colors uppercase">Paris • Dubai • Milan</span>
              </div>
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#D4AF37] transition-all">
                  <Instagram className="h-4 w-4 text-white/40 group-hover:text-[#D4AF37]" />
                </div>
                <span className="text-xs tracking-widest text-white/60 group-hover:text-white transition-colors uppercase">@JasmineDelta.Official</span>
              </div>
            </div>
          </div>

          {/* NAVIGATION COLUMNS */}
          {Object.entries(footerLinks).map(([title, links], idx) => (
            <motion.div 
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-[#D4AF37]">{title}</p>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href} 
                      className="relative text-sm text-white/40 hover:text-white transition-colors duration-300 group inline-block"
                    >
                      {link.label}
                      <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#D4AF37] transition-all duration-500 group-hover:w-full" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* MINIMALIST NEWSLETTER */}
          <div className="lg:col-span-1 space-y-6">
            <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-[#D4AF37]">Newsletter</p>
            <div className="relative">
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                className="w-full bg-transparent border-b border-white/10 py-2 text-xs tracking-widest focus:outline-none focus:border-[#D4AF37] transition-colors placeholder:text-white/20"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-white/40 hover:text-[#D4AF37] transition-colors">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR: LEGAL & TRUST INDICATORS */}
        <div className="pt-12 pb-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 text-[10px] tracking-[0.2em] text-white/30 uppercase">
          <div className="flex items-center gap-8">
             <div className="flex items-center gap-2">
                <ShieldCheck className="h-3 w-3" />
                <span>Secure Payments</span>
             </div>
             <div className="flex items-center gap-2">
                <Globe className="h-3 w-3" />
                <span>Global Shipping</span>
             </div>
          </div>
          
          <p>© 2026 Jasmine Delta. Crafted with obsession.</p>
          
          <div className="flex gap-6">
            <a href="#contact" className="hover:text-white transition-colors">Privacy</a>
            <a href="#contact" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;