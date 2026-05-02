import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import ShoppingProductTile from "./product-tile";
import { optimizeImageUrl } from "@/lib/utils";

export const SectionHeader = React.memo(({ title, subtitle, onScroll, scrollRef }) => {
  return (
    <div className="flex justify-between items-end mb-8">
      <div className="max-w-2xl">
        <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4">{title}</h2>
        {subtitle && <p className="text-gray-500 text-sm md:text-lg">{subtitle}</p>}
      </div>
      {onScroll && (
        <div className="flex gap-2">
          <Button variant="outline" size="icon" className="rounded-full" onClick={() => onScroll(scrollRef, "left")}>
            <ChevronLeftIcon className="w-4 h-4 md:w-6 md:h-6" />
          </Button>
          <Button variant="outline" size="icon" className="rounded-full" onClick={() => onScroll(scrollRef, "right")}>
            <ChevronRightIcon className="w-4 h-4 md:w-6 md:h-6" />
          </Button>
        </div>
      )}
    </div>
  );
});


export const CategorySection = React.memo(({ categories, scrollRef, onScroll, onNavigate }) => {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <SectionHeader 
          title="Collections" 
          subtitle="Explore curated lists of our latest trends and seasonal essentials." 
          onScroll={onScroll} 
          scrollRef={scrollRef} 
        />
        <div ref={scrollRef} className="flex overflow-x-auto gap-4 pb-4 no-scrollbar scroll-smooth">
          {categories.map((item) => (
            <div key={item.id} onClick={() => onNavigate(item, "category")} className="relative min-w-[280px] md:min-w-[350px] h-[300px] md:h-[400px] rounded-2xl overflow-hidden cursor-pointer group flex-shrink-0">
              <img 
                src={optimizeImageUrl(item.image, 400)} 
                alt={item.label} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                loading="lazy" 
                width={400}
                height={400}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl md:text-2xl font-semibold mb-1">{item.label}</h3>
                <p className="text-sm opacity-90">View Collections</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export const BrandSection = React.memo(({ brands, scrollRef, onScroll, onNavigate }) => {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <SectionHeader title="Top Brands" onScroll={onScroll} scrollRef={scrollRef} />
        <div ref={scrollRef} className="flex overflow-x-auto gap-6 pb-6 no-scrollbar scroll-smooth">
          {brands.map((item) => (
            <div key={item.id} onClick={() => onNavigate(item, "brand")} className="flex flex-col items-center flex-shrink-0 cursor-pointer group min-w-[120px] md:min-w-[180px]">
              <div className={`w-24 h-24 md:w-36 md:h-36 rounded-full overflow-hidden border shadow-sm transition-transform duration-300 group-hover:scale-110 mb-3 flex items-center justify-center p-4 ${item.color}`}>
                <img 
                  src={optimizeImageUrl(item.image, 200)} 
                  alt={item.label} 
                  className={`w-full h-full object-contain ${item.color === 'bg-black' ? 'brightness-0 invert' : ''}`} 
                  loading="lazy" 
                  width={200}
                  height={200}
                />
              </div>
              <span className="font-bold text-gray-900 text-sm md:text-base">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});


export const ProductGridSection = React.memo(({ products, isLoading, onGetDetails, onAddToCart }) => {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="text-center py-8">
          <div className="inline-flex items-center gap-2 mb-2">
            <p className="text-gray-500 uppercase tracking-widest text-3xl">Latest <span className="text-gray-900 font-medium">Collections</span></p>
            <p className="w-11 h-[2px] bg-gray-700"></p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {isLoading ? (
            [...Array(10)].map((_, i) => (
              <div key={i} className="space-y-3 animate-pulse"><div className="aspect-square bg-gray-100 rounded-2xl" /></div>
            ))
          ) : products?.map((item, index) => (
            <ShoppingProductTile 
              key={item._id} 
              product={item} 
              index={index}
              handleGetProductDetails={onGetDetails} 
              handleAddtoCart={onAddToCart} 
            />
          ))}

        </div>
      </div>
    </section>
  );
});

