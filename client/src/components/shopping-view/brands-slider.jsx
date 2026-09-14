import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import AnimatedHeading from "../common/animated-heading";
import { brandsWithIcon } from "@/config";

const brandBgColors = [
  'bg-[#E44D3A]/5', 'bg-[#3B5998]/5', 'bg-[#00A082]/5', 
  'bg-[#FFB800]/5', 'bg-[#8B5CF6]/5', 'bg-[#EC4899]/5',
  'bg-[#10B981]/5', 'bg-[#3B82F6]/5'
];

const BrandsSlider = React.memo(({ brandScrollRef, scroll, navigate }) => {
  return (
    <section className="pt-10 pb-8 md:pt-12 md:pb-12 bg-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="relative flex items-center justify-center mb-12">
           <div className="text-center space-y-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em]">Curated Partners</p>
              <AnimatedHeading 
                text="Shop by Brand" 
                className="text-3xl md:text-4xl font-outfit font-normal text-gray-900 tracking-tight" 
              />
           </div>
           <div className="absolute right-0 hidden md:flex gap-2">
              <Button variant="outline" size="icon" onClick={() => scroll(brandScrollRef, 'left')} className="h-10 w-10 md:h-12 md:w-12 rounded-full border-gray-100 text-gray-400 bg-white shadow-sm hover:text-gray-900 transition-all"><ChevronLeft className="w-5 h-5 md:w-6 md:h-6" /></Button>
              <Button variant="outline" size="icon" onClick={() => scroll(brandScrollRef, 'right')} className="h-10 w-10 md:h-12 md:w-12 rounded-full border-gray-100 text-gray-400 bg-white shadow-sm hover:text-gray-900 transition-all"><ChevronRight className="w-5 h-5 md:w-6 md:h-6" /></Button>
           </div>
        </div>
        <div ref={brandScrollRef} className="flex gap-8 md:gap-16 overflow-x-auto no-scrollbar pb-10 px-1 snap-x snap-mandatory scroll-smooth">
          {brandsWithIcon.map((brand, index) => (
            <div key={brand.id} onClick={() => navigate(`/listing?brand=${brand.id}`)} className="snap-start flex flex-col items-center gap-6 cursor-pointer group min-w-[140px] md:min-w-[180px]">
              <div className={`h-28 w-28 md:h-44 md:w-44 rounded-full ${brandBgColors[index % brandBgColors.length]} shadow-[0_15px_50px_rgba(0,0,0,0.05)] flex items-center justify-center p-2 md:p-3 transition-all duration-700 group-hover:shadow-2xl group-hover:-translate-y-3 relative overflow-hidden group-hover:scale-105 border border-transparent group-hover:border-gray-100`}>
                <img src={brand.image} className="w-full h-full object-cover rounded-full relative z-10 transition-all duration-700 group-hover:scale-110" alt={brand.label} />
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="text-center space-y-1">
                <p className="text-xs md:text-sm font-semibold text-gray-900 tracking-tight">{brand.label}</p>
                <div className="h-0.5 w-0 bg-gray-900 mx-auto transition-all duration-500 group-hover:w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default BrandsSlider;
