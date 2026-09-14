import React from "react";
import { ShoppingBag } from "lucide-react";

export default function ProductImageGallery({ productDetails, mainImage, setMainImage }) {
  const images = Array.from(
    new Set([
      productDetails?.image,
      ...(productDetails?.images?.map((img) => img.url) || []),
    ].filter(Boolean))
  );

  return (
    <div className="p-8 md:p-12 lg:pr-6">
      <div className="relative aspect-square rounded-[2rem] md:rounded-[3.5rem] overflow-hidden bg-[#F8F8F8] shadow-inner">
        <img 
          src={mainImage || productDetails?.image} 
          alt={productDetails?.title} 
          className="w-full h-full object-cover transition-all duration-700 hover:scale-105" 
        />
        <div className="absolute top-8 left-8">
          {productDetails?.salePrice > 0 ? (
            <div className="bg-red-600 text-white px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-xl">Sale</div>
          ) : (
            <div className="bg-[#0F172A] text-white px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-xl">In Stock</div>
          )}
        </div>
      </div>
      
      <div className="mt-8 flex gap-4 overflow-x-auto no-scrollbar pb-2">
         {images.map((img, idx) => (
            <div 
              key={idx}
              onClick={() => setMainImage(img)}
              className={`min-w-[80px] md:min-w-[100px] aspect-square rounded-[1.5rem] border-2 transition-all cursor-pointer overflow-hidden p-1 ${
                mainImage === img ? "border-gray-900 scale-95 shadow-lg" : "border-gray-100 hover:border-gray-300"
              }`}
            >
              <img src={img} className="w-full h-full object-cover rounded-xl" alt={`Gallery ${idx}`} />
            </div>
         ))}
         {images.length < 3 && [1, 2].slice(0, 3 - images.length).map((_, idx) => (
            <div key={idx} className="min-w-[80px] md:min-w-[100px] aspect-square rounded-[1.5rem] border-2 border-gray-50 bg-gray-50/30 flex items-center justify-center opacity-40">
              <ShoppingBag className="w-6 h-6 text-gray-200" />
            </div>
         ))}
      </div>
    </div>
  );
}
