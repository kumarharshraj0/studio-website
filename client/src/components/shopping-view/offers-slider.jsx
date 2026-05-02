import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Tag } from "lucide-react";

const OffersSlider = React.memo(({ offerScrollRef, scroll }) => {
  return (
    <section className="pt-10 pb-20 md:pt-12 md:pb-24 bg-[#FDFCFB]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="relative flex items-center justify-center mb-12">
          <div className="text-center space-y-1 overflow-hidden">
            <div className="flex flex-col items-center gap-1">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em]">Exclusive Deals</p>
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="text-3xl md:text-4xl font-outfit font-normal text-gray-900 tracking-tight"
                >
                  Best Offers For You
                </motion.h2>
            </div>
          </div>
          <div className="absolute right-0 hidden md:flex gap-2">
             <Button variant="outline" size="icon" onClick={() => scroll(offerScrollRef, 'left')} className="h-10 w-10 md:h-12 md:w-12 rounded-full border-gray-200 text-gray-400 hover:text-gray-900 transition-all bg-white shadow-sm"><ChevronLeft className="w-5 h-5 md:w-6 md:h-6" /></Button>
             <Button variant="outline" size="icon" onClick={() => scroll(offerScrollRef, 'right')} className="h-10 w-10 md:h-12 md:w-12 rounded-full border-gray-200 text-gray-400 hover:text-gray-900 transition-all bg-white shadow-sm"><ChevronRight className="w-5 h-5 md:w-6 md:h-6" /></Button>
          </div>
        </div>
        
        <div ref={offerScrollRef} className="flex gap-6 overflow-x-auto no-scrollbar pb-8 px-1 snap-x snap-mandatory scroll-smooth">
          <div className="snap-start min-w-[calc(100vw-5rem)] md:min-w-[420px] bg-gradient-to-br from-[#BC512B] to-[#E44D3A] rounded-[2.5rem] p-10 h-[300px] md:h-64 relative overflow-hidden group cursor-pointer shadow-xl">
             <div className="relative z-10 h-full flex flex-col justify-center gap-6">
               <div className="space-y-1">
                 <h3 className="text-4xl md:text-4xl font-outfit font-normal text-white">50% OFF</h3>
                 <p className="text-white/80 text-sm font-medium">Up to ₹100 on your first order...</p>
               </div>
               <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20 text-white font-semibold text-[13px] uppercase tracking-widest w-fit shadow-inner">
                 <Tag className="w-4 h-4" /> WELCOME50
               </div>
             </div>
             <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070" className="absolute right-[-15%] bottom-[-15%] w-72 opacity-30 grayscale group-hover:scale-110 transition-transform duration-700" alt="Offer" />
          </div>
          {/* Offer 2 */}
          <div className="snap-start min-w-[calc(100vw-5rem)] md:min-w-[420px] bg-gradient-to-br from-[#2B46BC] to-[#3B5998] rounded-[2.5rem] p-10 h-[300px] md:h-64 relative overflow-hidden group cursor-pointer shadow-xl">
             <div className="relative z-10 h-full flex flex-col justify-center gap-6">
               <div className="space-y-1">
                 <h3 className="text-4xl md:text-4xl font-outfit font-normal text-white">Buy 1 Get 1</h3>
                 <p className="text-white/80 text-sm font-medium">On all premium products today</p>
               </div>
               <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20 text-white font-semibold text-[13px] uppercase tracking-widest w-fit shadow-inner">
                 <Tag className="w-4 h-4" /> BOGODEAL
               </div>
             </div>
             <img src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=2080" className="absolute right-[-15%] bottom-[-15%] w-72 opacity-30 grayscale group-hover:scale-110 transition-transform duration-700" alt="Offer" />
          </div>
          {/* Offer 3 */}
          <div className="snap-start min-w-[calc(100vw-5rem)] md:min-w-[420px] bg-gradient-to-br from-[#00A082] to-[#00C9A7] rounded-[2.5rem] p-10 h-[300px] md:h-64 relative overflow-hidden group cursor-pointer shadow-xl">
             <div className="relative z-10 h-full flex flex-col justify-center gap-6">
               <div className="space-y-1">
                 <h3 className="text-4xl md:text-4xl font-outfit font-normal text-white">Free Delivery</h3>
                 <p className="text-white/80 text-sm font-medium">On orders above ₹500</p>
               </div>
               <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20 text-white font-semibold text-[13px] uppercase tracking-widest w-fit shadow-inner">
                 <Tag className="w-4 h-4" /> FREEDEL
               </div>
             </div>
             <img src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1964" className="absolute right-[-15%] bottom-[-15%] w-72 opacity-30 grayscale group-hover:scale-110 transition-transform duration-700" alt="Offer" />
          </div>
        </div>
      </div>
    </section>
  );
});

export default OffersSlider;
