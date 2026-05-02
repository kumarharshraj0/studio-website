import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { studioBanners } from "@/hooks/use-home";
import { optimizeImageUrl } from "@/lib/utils";


const HeroBanner = React.memo(({ currentSlide, setCurrentSlide, navigate }) => {
  return (
    <section className="relative w-full bg-white pt-16 pb-4 md:pt-24 md:pb-6 px-4 md:px-8 lg:px-16 overflow-hidden">
      <div className="relative w-full h-[320px] md:h-[600px] lg:h-[82vh] rounded-[2rem] md:rounded-[4rem] overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.3)] group bg-[#0A0A0A]">
        <AnimatePresence mode="wait">
          {studioBanners?.map((slide, index) => index === currentSlide && (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <img 
                src={optimizeImageUrl(slide.image, 1200)} 
                className="w-full h-full object-cover brightness-90 transition-transform duration-1000 group-hover:scale-105" 
                alt="Hero Banner" 
                fetchpriority={index === 0 ? "high" : "auto"}
                loading={index === 0 ? "eager" : "lazy"}
                width={1920}
                height={1080}
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/20" />
              
              <div className={`absolute inset-0 container mx-auto px-6 md:px-20 flex flex-col justify-center ${slide.align}`}>
                <div className={`max-w-3xl space-y-4 md:space-y-6 ${slide.text}`}>
                  <div className="overflow-hidden">
                    <motion.p 
                      initial={{ opacity: 0, y: "100%" }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5, duration: 0.8 }}
                      className="text-[9px] md:text-[11px] font-bold text-white/70 uppercase tracking-[0.4em] md:tracking-[0.5em]"
                    >
                      {slide.subtitle}
                    </motion.p>
                  </div>
                  <div className="overflow-hidden">
                    <motion.h1 
                      initial={{ opacity: 0, y: "100%" }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.7, duration: 1 }}
                      className="text-3xl md:text-7xl font-outfit text-white font-normal tracking-tighter leading-[0.95]"
                    >
                      {slide.title.split(' ').map((word, i) => (
                        <span key={i} className={i === 0 ? "block opacity-60" : "block font-medium"}>{word} </span>
                      ))}
                    </motion.h1>
                  </div>
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.8 }}
                    className="pt-2 md:pt-4"
                  >
                    <Button 
                      onClick={() => navigate('/shop/listing')} 
                      className="h-10 md:h-14 px-8 md:px-10 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white font-semibold uppercase text-[8px] md:text-[9px] tracking-[0.2em] md:tracking-[0.3em] hover:bg-white hover:text-black transition-all shadow-2xl group"
                    >
                      Explore Collection <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        <div className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {studioBanners.map((_, idx) => (
            <div 
              key={idx} 
              onClick={() => setCurrentSlide(idx)}
              className={`h-1 transition-all duration-500 cursor-pointer rounded-full ${idx === currentSlide ? "w-8 md:w-12 bg-white" : "w-4 md:w-6 bg-white/30 hover:bg-white/50"}`} 
            />
          ))}
        </div>
      </div>
    </section>
  );
});

export default HeroBanner;
