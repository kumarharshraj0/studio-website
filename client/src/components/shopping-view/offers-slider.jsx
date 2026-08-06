import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Tag } from "lucide-react";

const OffersSlider = React.memo(({ offerScrollRef, scroll }) => {
  return (
    <section className="pt-10 pb-8 md:pt-12 md:pb-12 bg-[#FDFCFB]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="relative flex items-center justify-center mb-12">
          <div className="text-center space-y-1 overflow-hidden">
            <div className="flex flex-col items-start gap-2 text-left">
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="text-3xl md:text-4xl font-serif text-gray-900"
                >
                  Best Offers For You
                </motion.h2>
                <p className="text-gray-500 text-sm md:text-base">Grab the best deals before they expire</p>
            </div>
          </div>
          <div className="absolute right-0 hidden md:flex gap-2">
             <Button variant="outline" size="icon" onClick={() => scroll(offerScrollRef, 'left')} className="h-10 w-10 md:h-12 md:w-12 rounded-full border-gray-200 text-gray-400 hover:text-gray-900 transition-all bg-white shadow-sm"><ChevronLeft className="w-5 h-5 md:w-6 md:h-6" /></Button>
             <Button variant="outline" size="icon" onClick={() => scroll(offerScrollRef, 'right')} className="h-10 w-10 md:h-12 md:w-12 rounded-full border-gray-200 text-gray-400 hover:text-gray-900 transition-all bg-white shadow-sm"><ChevronRight className="w-5 h-5 md:w-6 md:h-6" /></Button>
          </div>
        </div>
        
        <div ref={offerScrollRef} className="flex gap-6 overflow-x-auto no-scrollbar pb-8 px-1 snap-x snap-mandatory scroll-smooth">
          <div className="snap-start snap-center shrink-0 w-full md:w-[420px] md:min-w-[420px] bg-gradient-to-br from-[#FF416C] to-[#FF4B2B] rounded-2xl p-6 md:p-8 h-[200px] md:h-[220px] relative overflow-hidden group cursor-pointer shadow-md">
             <div className="relative z-10 h-full flex flex-col justify-center gap-4">
               <div className="space-y-1">
                 <h3 className="text-3xl md:text-4xl font-serif text-white">50% OFF</h3>
                 <p className="text-white/90 text-sm">Up to ₹100 on your first order...</p>
               </div>
               <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded border border-white/30 text-white font-medium text-xs tracking-wide w-fit">
                 <Tag className="w-3 h-3" /> WELCOME50
               </div>
             </div>
             <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400" width="360" height="240" loading="lazy" className="absolute right-[-15%] bottom-[-15%] w-72 opacity-30 grayscale group-hover:scale-110 transition-transform duration-700" alt="Offer" />
          </div>
          {/* Offer 2 */}
          <div className="snap-start snap-center shrink-0 w-full md:w-[420px] md:min-w-[420px] bg-gradient-to-br from-[#4776E6] to-[#8E54E9] rounded-2xl p-6 md:p-8 h-[200px] md:h-[220px] relative overflow-hidden group cursor-pointer shadow-md">
             <div className="relative z-10 h-full flex flex-col justify-center gap-4">
               <div className="space-y-1">
                 <h3 className="text-3xl md:text-4xl font-serif text-white">Buy 1 Get 1</h3>
                 <p className="text-white/90 text-sm">On all premium products today</p>
               </div>
               <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded border border-white/30 text-white font-medium text-xs tracking-wide w-fit">
                 <Tag className="w-3 h-3" /> BOGODEAL
               </div>
             </div>
             <img src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=400" width="360" height="360" loading="lazy" className="absolute right-[-15%] bottom-[-15%] w-72 opacity-30 grayscale group-hover:scale-110 transition-transform duration-700" alt="Offer" />
          </div>
          {/* Offer 3 */}
          <div className="snap-start snap-center shrink-0 w-full md:w-[420px] md:min-w-[420px] bg-gradient-to-br from-[#11998e] to-[#38ef7d] rounded-2xl p-6 md:p-8 h-[200px] md:h-[220px] relative overflow-hidden group cursor-pointer shadow-md">
             <div className="relative z-10 h-full flex flex-col justify-center gap-4">
               <div className="space-y-1">
                 <h3 className="text-3xl md:text-4xl font-serif text-white">Free Delivery</h3>
                 <p className="text-white/90 text-sm">On orders above ₹500</p>
               </div>
               <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded border border-white/30 text-white font-medium text-xs tracking-wide w-fit">
                 <Tag className="w-3 h-3" /> FREEDEL
               </div>
             </div>
             <img src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=400" width="360" height="450" loading="lazy" className="absolute right-[-15%] bottom-[-15%] w-72 opacity-30 grayscale group-hover:scale-110 transition-transform duration-700" alt="Offer" />
          </div>
        </div>
      </div>
    </section>
  );
});

export default OffersSlider;
