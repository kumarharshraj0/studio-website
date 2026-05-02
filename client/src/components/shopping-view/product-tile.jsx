import React from "react";
import { Badge } from "../ui/badge";
import { brandOptionsMap } from "@/config";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { motion } from "framer-motion";
import { useProductTile } from "@/hooks/use-product-tile";
import { optimizeImageUrl } from "@/lib/utils";


const ShoppingProductTile = React.memo(({ product, handleGetProductDetails, handleAddtoCart, index }) => {
  const { isWishlisted, handleAddToWishlist } = useProductTile(product);

  return (
    <motion.div 
      whileHover={{ y: -8 }} onClick={() => handleGetProductDetails(product?._id)}
      className="group relative bg-white rounded-xl overflow-hidden transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] cursor-pointer border border-gray-50"
    >
      <div className="relative aspect-square overflow-hidden bg-[#F8F8F8]">
        <motion.img 
          initial={{ scale: 1 }} whileHover={{ scale: 1.05 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          src={optimizeImageUrl(product?.image, 500)} alt={product?.title} 
          className="w-full h-full object-cover" 
          fetchpriority={index < 5 ? "high" : "auto"}
          loading={index < 5 ? "eager" : "lazy"}
          width={500}
          height={500}
        />




        <motion.button 
          whileTap={{ scale: 0.9 }} onClick={handleAddToWishlist}
          className="absolute top-2.5 right-2.5 h-8 w-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-gray-900 shadow-sm transition-all duration-300 hover:bg-white hover:scale-110 z-10"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? "fill-red-500 text-red-500" : "text-gray-900"} stroke-[1.5]`} />
        </motion.button>
        <motion.button 
          whileTap={{ scale: 0.9 }} onClick={(e) => { e.stopPropagation(); handleAddtoCart(product?._id); }}
          className="absolute bottom-2.5 right-2.5 h-8 w-8 rounded-full bg-gray-900/90 backdrop-blur-sm text-white flex items-center justify-center transition-all duration-300 hover:bg-black hover:scale-110 z-10 opacity-0 group-hover:opacity-100 shadow-lg"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
        </motion.button>
        {product?.totalStock === 0 ? (
          <Badge className="absolute top-2.5 left-2.5 bg-red-500 text-white font-bold text-[8px] uppercase px-1.5 py-0.5 rounded-sm">Out</Badge>
        ) : product?.salePrice > 0 ? (
          <Badge className="absolute top-2.5 left-2.5 bg-red-600 text-white font-bold text-[8px] uppercase px-1.5 py-0.5 rounded-sm">Sale</Badge>
        ) : null}
      </div>
      <div className="p-3.5 space-y-2">
        <div className="space-y-0">
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{brandOptionsMap[product?.brand]}</p>
          <h3 className="text-[12px] font-semibold text-gray-900 line-clamp-1 tracking-tight">{product?.title}</h3>
        </div>
        <div className="flex items-center gap-0.5">
           {[...Array(5)].map((_, i) => (
             <Star key={i} className={`w-2.5 h-2.5 ${i < 4 ? "fill-yellow-400 text-yellow-400" : "text-gray-200 fill-gray-200"}`} />
           ))}
        </div>
        <div className="flex items-center gap-2">
          {product?.salePrice > 0 ? (
            <div className="flex items-center gap-1.5">
              <span className="text-[13px] font-bold text-gray-900 tracking-tight">₹{product?.salePrice}</span>
              <span className="text-[10px] font-medium text-gray-400 line-through">₹{product?.price}</span>
            </div>
          ) : (
            <span className="text-[13px] font-bold text-gray-900 tracking-tight">₹{product?.price}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
});


export default ShoppingProductTile;
