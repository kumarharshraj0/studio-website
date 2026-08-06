import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ChevronRight as ChevronRightIcon } from "lucide-react";
import { categoriesWithIcon } from "@/config";

const CollectionsSlider = React.memo(({ collectionScrollRef, scroll, navigate }) => {
  return (
    <section className="pt-8 pb-20 md:pt-12 md:pb-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="relative flex items-center justify-center mb-12">
           <div className="text-center space-y-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em]">Season Picks</p>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-3xl md:text-4xl font-outfit font-normal text-gray-900 tracking-tight"
              >
                Shop by Collection
              </motion.h2>
           </div>

          <div className="absolute right-0 hidden md:flex items-center gap-2">
               <Button variant="outline" size="icon" onClick={() => scroll(collectionScrollRef, 'left')} className="h-10 w-10 md:h-12 md:w-12 rounded-full border-gray-100 text-gray-400 bg-white shadow-sm hover:text-gray-900 transition-all"><ChevronLeft className="w-5 h-5 md:w-6 md:h-6" /></Button>
               <Button variant="outline" size="icon" onClick={() => scroll(collectionScrollRef, 'right')} className="h-10 w-10 md:h-12 md:w-12 rounded-full border-gray-100 text-gray-400 bg-white shadow-sm hover:text-gray-900 transition-all"><ChevronRight className="w-5 h-5 md:w-6 md:h-6" /></Button>
          </div>
        </div>
        
        <motion.div 
          ref={collectionScrollRef} 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-row gap-4 md:gap-6 overflow-x-auto no-scrollbar pb-8 px-1 snap-x snap-mandatory scroll-smooth"
        >
          {categoriesWithIcon.map((cat, idx) => (
            <motion.div 
              key={cat.id} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              onClick={() => navigate(`/listing?category=${cat.id}`)} 
              className="snap-start snap-center shrink-0 w-full md:w-[280px] md:min-w-[280px] h-[260px] md:h-[340px] relative rounded-2xl overflow-hidden cursor-pointer group shadow-lg transition-all duration-300 hover:shadow-xl"
            >
              <img src={cat.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={cat.label} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-90 transition-opacity duration-300" />
              <div className="absolute bottom-6 left-6 space-y-1">
                <h3 className="text-2xl font-serif text-white leading-tight">{cat.label}</h3>
                <p className="text-sm text-gray-200">Explore Now <ChevronRightIcon className="inline w-3 h-3" /></p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
});

export default CollectionsSlider;
