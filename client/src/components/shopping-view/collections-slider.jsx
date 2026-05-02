import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ChevronRight as ChevronRightIcon } from "lucide-react";
import { categoriesWithIcon } from "@/config";

const CollectionsSlider = React.memo(({ collectionScrollRef, scroll, navigate }) => {
  return (
    <section className="pt-10 pb-20 md:pt-12 md:pb-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="relative flex items-center justify-center mb-12">
          <div className="text-center space-y-1">
             <div className="flex flex-col items-center gap-1">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em]">Season Picks</p>
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="text-3xl md:text-4xl font-outfit font-normal text-gray-900 tracking-tight leading-tight"
                >
                  Shop by Collection
                </motion.h2>
             </div>
          </div>

          <div className="absolute right-0 hidden md:flex items-center gap-6">
            <button onClick={() => navigate('/shop/listing')} className="text-gray-900 font-bold text-[10px] uppercase tracking-widest flex items-center gap-2 hover:underline">
              View All <ChevronRightIcon className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
               <Button variant="outline" size="icon" onClick={() => scroll(collectionScrollRef, 'left')} className="h-10 w-10 md:h-12 md:w-12 rounded-full border-gray-100 text-gray-400 bg-white shadow-sm hover:text-gray-900 transition-all"><ChevronLeft className="w-5 h-5 md:w-6 md:h-6" /></Button>
               <Button variant="outline" size="icon" onClick={() => scroll(collectionScrollRef, 'right')} className="h-10 w-10 md:h-12 md:w-12 rounded-full border-gray-100 text-gray-400 bg-white shadow-sm hover:text-gray-900 transition-all"><ChevronRight className="w-5 h-5 md:w-6 md:h-6" /></Button>
            </div>
          </div>
        </div>
        
        <motion.div 
          ref={collectionScrollRef} 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row gap-6 overflow-x-auto no-scrollbar pb-8 px-1 snap-x snap-mandatory scroll-smooth"
        >
          {categoriesWithIcon.map((cat, idx) => (
            <motion.div 
              key={cat.id} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              onClick={() => navigate(`/shop/listing?category=${cat.id}`)} 
              className="snap-start w-full md:min-w-[340px] h-[340px] md:h-[480px] relative rounded-[2rem] md:rounded-[3rem] overflow-hidden cursor-pointer group shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-50"
            >
              <img src={cat.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={cat.label} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-10 left-10 space-y-1">
                <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Category</p>
                <h3 className="text-3xl font-outfit font-normal text-white tracking-tight leading-none">{cat.label}</h3>
                <div className="h-0.5 w-0 bg-white transition-all duration-500 group-hover:w-full mt-2" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
});

export default CollectionsSlider;
