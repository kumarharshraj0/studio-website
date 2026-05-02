import React, { Suspense, lazy } from "react";
import { useHome } from "@/hooks/use-home";
import HeroBanner from "@/components/shopping-view/hero-banner";
import FloatingSupport from "@/components/shopping-view/floating-support";

const OffersSlider = lazy(() => import("@/components/shopping-view/offers-slider"));
const CollectionsSlider = lazy(() => import("@/components/shopping-view/collections-slider"));
const BrandsSlider = lazy(() => import("@/components/shopping-view/brands-slider"));
const FeaturedProductsGrid = lazy(() => import("@/components/shopping-view/featured-products-grid"));
const TrustSignals = lazy(() => import("@/components/shopping-view/trust-signals"));
const InstagramFeed = lazy(() => import("@/components/shopping-view/instagram-feed"));
const Newsletter = lazy(() => import("@/components/shopping-view/newsletter"));
const Footer = lazy(() => import("@/components/shopping-view/footer"));
const Testimonials = lazy(() => import("@/components/shopping-view/testimonials"));
const FAQ = lazy(() => import("@/components/shopping-view/faq"));
const ProductDetailsDialog = lazy(() => import("@/components/shopping-view/product-details"));




function ShoppingHome() {
  const {
    currentSlide, setCurrentSlide, openDetailsDialog, setOpenDetailsDialog,
    productList, productDetails, offerScrollRef, collectionScrollRef, brandScrollRef,
    handleGetProductDetails, handleAddtoCart, scroll, navigate
  } = useHome();

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <HeroBanner currentSlide={currentSlide} setCurrentSlide={setCurrentSlide} navigate={navigate} />



      <Suspense fallback={<div className="h-40 flex items-center justify-center animate-pulse bg-gray-50 text-[10px] font-bold uppercase tracking-widest text-gray-300">Loading Content...</div>}>

        <OffersSlider offerScrollRef={offerScrollRef} scroll={scroll} />
        <CollectionsSlider collectionScrollRef={collectionScrollRef} scroll={scroll} navigate={navigate} />
        <BrandsSlider brandScrollRef={brandScrollRef} scroll={scroll} navigate={navigate} />

        <div className="pt-20">
          <FeaturedProductsGrid
            productList={productList}
            handleGetProductDetails={handleGetProductDetails}
            handleAddtoCart={handleAddtoCart}
            navigate={navigate}
          />
        </div>

        {/* Industry Section: Press / Featured In */}
        <div className="py-20 border-y border-gray-50 bg-[#FAFAFA]/50">
          <div className="container mx-auto px-10">
            <p className="text-center text-[10px] font-bold text-gray-300 uppercase tracking-[0.4em] mb-12">As Seen In</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
              <span className="text-2xl font-serif font-bold tracking-tighter">VOGUE</span>
              <span className="text-2xl font-serif font-black tracking-widest italic">ELLE</span>
              <span className="text-2xl font-serif font-bold uppercase tracking-tight">Harper's BAZAAR</span>
              <span className="text-2xl font-serif font-normal italic">GQ</span>
              <span className="text-2xl font-serif font-bold tracking-widest">COSMOPOLITAN</span>
            </div>
          </div>
        </div>

        <TrustSignals />
        <Testimonials />
        <InstagramFeed />
        <FAQ />
        <Newsletter />
        <Footer />
      </Suspense>

      <FloatingSupport />

      <Suspense fallback={null}>
        <ProductDetailsDialog open={openDetailsDialog} setOpen={setOpenDetailsDialog} productDetails={productDetails} />
      </Suspense>

    </div>
  );
}

export default ShoppingHome;
