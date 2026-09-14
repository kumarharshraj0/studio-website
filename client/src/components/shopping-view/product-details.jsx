import React from "react";
import { StarIcon, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useDispatch } from "react-redux";
import { setProductDetails } from "@/store/shop/products-slice";
import { useProductDetails } from "@/hooks/use-product-details";
import ProductImageGallery from "./product-image-gallery";
import ProductInfo from "./product-info";
import ProductReviewForm from "./product-review-form";
import ProductReviewsList from "./product-reviews-list";

function ProductDetailsDialog({ open, setOpen, productDetails }) {
  const dispatch = useDispatch();
  const {
    reviewMsg, setReviewMsg, rating, setRating, quantity, setQuantity,
    mainImage, setMainImage, reviews, averageReview, handleAddReview,
    handleAddtoCart, selectedSize, setSelectedSize, selectedColor, setSelectedColor
  } = useProductDetails(productDetails);

  return (
    <Dialog open={open} onOpenChange={() => { setOpen(false); dispatch(setProductDetails()); }}>
      <DialogContent className="sm:max-w-[98vw] lg:max-w-[1250px] p-0 bg-white border-none shadow-[0_50px_100px_rgba(0,0,0,0.15)] overflow-y-auto max-h-[95vh] rounded-[2.5rem]">
        <DialogTitle className="sr-only">{productDetails?.title || "Product Details"}</DialogTitle>
        <DialogDescription className="sr-only">View details, reviews, and purchase options for {productDetails?.title || "this product"}.</DialogDescription>
        <div className="px-10 pt-10 flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest font-outfit">
           <span>Home</span> <ChevronRight className="w-3 h-3" /> <span>Shop</span> <ChevronRight className="w-3 h-3" /> 
           <span className="text-gray-900">{productDetails?.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-0">
          <ProductImageGallery productDetails={productDetails} mainImage={mainImage} setMainImage={setMainImage} />
          <ProductInfo 
            productDetails={productDetails} averageReview={averageReview} reviewsCount={reviews?.length || 0}
            quantity={quantity} setQuantity={setQuantity} handleAddtoCart={handleAddtoCart}
            selectedSize={selectedSize} setSelectedSize={setSelectedSize}
            selectedColor={selectedColor} setSelectedColor={setSelectedColor}
          />
        </div>

        <div className="bg-[#FAFAFA] p-10 md:p-20 border-t border-gray-50">
          <div className="max-w-6xl mx-auto">
             <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-20">
               <div className="space-y-6">
                  <h2 className="text-3xl md:text-4xl font-outfit font-bold text-gray-900 tracking-tight">Customer Reviews</h2>
                  <div className="flex items-end gap-4">
                    <span className="text-7xl font-bold text-gray-900 leading-none">{averageReview.toFixed(1)}</span>
                    <div className="space-y-2 mb-1">
                      <p className="text-gray-300 font-semibold text-2xl">/ 5.0</p>
                      <div className="flex gap-1">
                         {[...Array(5)].map((_, i) => (
                           <StarIcon key={i} className={`w-5 h-5 ${i < Math.round(averageReview) ? "fill-yellow-500 text-yellow-500" : "text-gray-200 fill-gray-200"}`} />
                         ))}
                      </div>
                    </div>
                  </div>
               </div>
               <div className="flex items-center gap-10 text-left">
                  <div><p className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.2em]">Showing</p><p className="text-lg font-bold text-gray-900 uppercase">{reviews?.length || 0} Reviews</p></div>
                  <div><p className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.2em]">Sort by</p><p className="text-lg font-bold text-gray-900 uppercase border-b-2 border-gray-900 cursor-pointer">Latest</p></div>
               </div>
             </div>

             <div className="grid grid-cols-1 lg:grid-cols-[440px_1fr] gap-20">
                <ProductReviewForm rating={rating} setRating={setRating} reviewMsg={reviewMsg} setReviewMsg={setReviewMsg} handleAddReview={handleAddReview} />
                <ProductReviewsList reviews={reviews} />
             </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default ProductDetailsDialog;
