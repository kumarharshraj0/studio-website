import React from "react";
import { StarIcon, ShoppingBag, Heart, Minus, Plus, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const ProductInfo = React.memo(({ 
  productDetails, averageReview, reviewsCount, quantity, 
  setQuantity, handleAddtoCart, selectedSize, setSelectedSize,
  selectedColor, setSelectedColor 
}) => {
  return (
    <div className="p-8 md:p-12 lg:pl-10 flex flex-col justify-center">
      <div className="space-y-10">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 text-[11px] font-bold text-gray-400 uppercase tracking-[0.3em]">
            {productDetails?.brand} • {productDetails?.category}
          </div>
          <div className="flex items-center gap-2 text-[10px] font-bold text-green-500 uppercase tracking-widest bg-green-50 px-3 py-1 rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> Active Listing
          </div>
        </div>

        <h1 className="text-3xl md:text-5xl font-outfit font-bold text-[#0F172A] tracking-tighter leading-tight uppercase">
          {productDetails?.title}
        </h1>

        <div className="flex items-center gap-8">
          <div className="flex items-center gap-1.5">
             <div className="flex gap-0.5">
               {[...Array(5)].map((_, i) => (
                 <StarIcon key={i} className={`w-4 h-4 ${i < Math.round(averageReview) ? "fill-yellow-500 text-yellow-500" : "text-gray-200 fill-gray-200"}`} />
               ))}
             </div>
             <span className="text-[11px] font-bold text-gray-400 ml-1">({averageReview.toFixed(1)} / 5.0)</span>
          </div>
          <div className="h-4 w-[1px] bg-gray-100" />
          <span className="text-[11px] font-bold text-gray-900 underline decoration-gray-200 underline-offset-4">{reviewsCount} Reviews</span>
        </div>

        <div className="text-4xl md:text-5xl font-outfit font-bold text-[#0F172A] tracking-tighter">
          ₹{productDetails?.salePrice > 0 ? productDetails?.salePrice.toLocaleString() : productDetails?.price.toLocaleString()}
        </div>

        <p className="text-gray-500 text-sm md:text-base font-medium leading-relaxed max-w-lg">
          {productDetails?.description || "Exceptional piece from the Modish Wear core collection."}
        </p>

        {productDetails?.colors && productDetails?.colors?.length > 0 && (
          <div className="space-y-3 pt-2">
            <p className="text-sm font-bold text-gray-900 uppercase tracking-wider">Color</p>
            <div className="flex flex-wrap gap-2">
              {productDetails?.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-4 py-2 border text-sm font-bold uppercase rounded-lg transition-all ${selectedColor === color ? "bg-gray-900 text-white border-gray-900" : "bg-white text-gray-700 border-gray-200 hover:border-gray-900"}`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
        )}

        {productDetails?.sizes && productDetails?.sizes?.length > 0 && (
          <div className="space-y-3 pt-2">
            <p className="text-sm font-bold text-gray-900 uppercase tracking-wider">Size</p>
            <div className="flex flex-wrap gap-2">
              {productDetails?.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 border text-sm font-bold uppercase rounded-lg transition-all ${selectedSize === size ? "bg-gray-900 text-white border-gray-900" : "bg-white text-gray-700 border-gray-200 hover:border-gray-900"}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-5 pt-4">
          <div className="flex items-center bg-gray-50/80 rounded-2xl p-1.5 border border-gray-100">
             <Button variant="ghost" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="h-12 w-12 rounded-xl hover:bg-white transition-all"><Minus className="w-4 h-4" /></Button>
             <span className="w-12 text-center font-bold text-base">{quantity}</span>
             <Button variant="ghost" size="icon" onClick={() => setQuantity(quantity + 1)} className="h-12 w-12 rounded-xl hover:bg-white transition-all"><Plus className="w-4 h-4" /></Button>
          </div>
          <Button 
            onClick={handleAddtoCart} 
            disabled={productDetails?.totalStock === 0} 
            className="h-16 flex-1 min-w-[240px] rounded-2xl bg-[#0F172A] hover:bg-black text-white font-bold uppercase text-[11px] tracking-[0.25em] flex items-center justify-center gap-3 shadow-2xl transition-all active:scale-95"
          >
            <ShoppingBag className="w-5 h-5" /> {productDetails?.totalStock === 0 ? "Out of Stock" : "Add to Cart"}
          </Button>
          <Button variant="outline" size="icon" className="h-16 w-16 rounded-2xl border-gray-100 text-gray-400 hover:text-red-500 hover:border-red-100 transition-all shadow-sm">
            <Heart className="w-6 h-6 stroke-[1.5]" />
          </Button>
        </div>

        <Separator className="bg-gray-100 opacity-50" />

        <div className="grid grid-cols-3 gap-8">
          <div className="space-y-3">
             <div className="flex items-center gap-2.5 text-gray-900"><Truck className="w-5 h-5 stroke-[1.2]" /><span className="text-[10px] font-semibold uppercase tracking-widest">Swift Delivery</span></div>
             <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-widest leading-none">2-3 Business Days</p>
          </div>
          <div className="space-y-3">
             <div className="flex items-center gap-2.5 text-gray-900"><RotateCcw className="w-5 h-5 stroke-[1.2]" /><span className="text-[10px] font-semibold uppercase tracking-widest">Easy Returns</span></div>
             <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-widest leading-none">30-Day Policy</p>
          </div>
          <div className="space-y-3">
             <div className="flex items-center gap-2.5 text-gray-900"><ShieldCheck className="w-5 h-5 stroke-[1.2]" /><span className="text-[10px] font-semibold uppercase tracking-widest">Secure Pay</span></div>
             <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-widest leading-none">100% Genuine</p>
          </div>
        </div>
      </div>
    </div>
  );
});

export default ProductInfo;

