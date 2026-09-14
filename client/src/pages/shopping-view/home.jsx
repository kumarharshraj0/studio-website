import React, { Suspense, lazy } from "react";
import { useHome } from "@/hooks/use-home";
import HeroBanner from "@/components/shopping-view/hero-banner";
import FloatingSupport from "@/components/shopping-view/floating-support";
import SEO from "@/components/seo";

import OffersSlider from "@/components/shopping-view/offers-slider";
import CollectionsSlider from "@/components/shopping-view/collections-slider";
import BrandsSlider from "@/components/shopping-view/brands-slider";
import FeaturedProductsGrid from "@/components/shopping-view/featured-products-grid";

const TrustSignals = lazy(() => import("@/components/shopping-view/trust-signals"));
const ShopByOccasion = lazy(() => import("@/components/shopping-view/shop-by-occasion"));
const Newsletter = lazy(() => import("@/components/shopping-view/newsletter"));
const Testimonials = lazy(() => import("@/components/shopping-view/testimonials"));
const FAQ = lazy(() => import("@/components/shopping-view/faq"));
const ProductDetailsDialog = lazy(() => import("@/components/shopping-view/product-details"));




function ShoppingHome() {
  const {
    currentSlide, setCurrentSlide, openDetailsDialog, setOpenDetailsDialog,
    productList, productDetails, offerScrollRef, collectionScrollRef, brandScrollRef,
    handleGetProductDetails, handleAddtoCart, scroll, navigate, featureImageList
  } = useHome();

  const [loadBelowFold, setLoadBelowFold] = React.useState(false);
  const observerRef = React.useRef(null);

  React.useEffect(() => {
    if (!observerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !loadBelowFold) {
          setLoadBelowFold(true);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(observerRef.current);
    return () => observer.disconnect();
  }, [loadBelowFold]);

  return (
    <div className="flex flex-col min-h-screen bg-[#FDFBF7]">
      <SEO 
        title="Home"
        description="Discover the best premium streetwear and formal collections at Modish Wear. Shop trendy printed shirts, Korean pants, and accessories at budget-friendly prices."
        keywords="streetwear, formal wear, printed shirts, korean pants, modish wear, clothing store, fashion"
      />
      <HeroBanner 
        featureImageList={featureImageList}
        currentSlide={currentSlide} 
        setCurrentSlide={setCurrentSlide} 
        navigate={navigate} 
      />



        {/* Lazy load trigger point */}
        <div ref={observerRef} className="h-[1px] w-full" />
        
        {loadBelowFold && (
          <>
            <OffersSlider offerScrollRef={offerScrollRef} scroll={scroll} />
            <CollectionsSlider collectionScrollRef={collectionScrollRef} scroll={scroll} navigate={navigate} />
            <BrandsSlider brandScrollRef={brandScrollRef} scroll={scroll} navigate={navigate} />

            <section className="py-8 md:py-16 bg-[#F4F7F5] border-y border-black/5">
              <FeaturedProductsGrid
                productList={productList}
                handleGetProductDetails={handleGetProductDetails}
                handleAddtoCart={handleAddtoCart}
                navigate={navigate}
              />
            </section>

            <section className="py-8 md:py-16 bg-[#FDF6F5]">
              <FeaturedProductsGrid
                productList={productList?.filter(p => p.category === 'cargo')}
                handleGetProductDetails={handleGetProductDetails}
                handleAddtoCart={handleAddtoCart}
                navigate={navigate}
                title="Trending Cargo Collection"
                subtitle="Trending"
                label="Utility Wear"
              />
            </section>

            <section className="py-8 md:py-16 bg-[#F5F6F8] border-y border-black/5">
              <FeaturedProductsGrid
                productList={productList?.filter(p => p.category === 'shirts')}
                handleGetProductDetails={handleGetProductDetails}
                handleAddtoCart={handleAddtoCart}
                navigate={navigate}
                title="Premium Shirts Edition"
                subtitle="Premium"
                label="Top Wear"
              />
            </section>

            {/* Industry Section: Press / Featured In */}
            <div className="py-20 bg-[#FCF9F2]">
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

            <div className="bg-[#F8F7FA]">
              <Suspense fallback={<div className="h-40 flex items-center justify-center animate-pulse text-[10px] font-bold uppercase tracking-widest text-gray-400">Loading Content...</div>}>
                <TrustSignals />
                <Testimonials />
                <ShopByOccasion navigate={navigate} />
                <FAQ />
                <Newsletter />
              </Suspense>
            </div>

            <FloatingSupport />
          </>
        )}

      <Suspense fallback={null}>
        <ProductDetailsDialog open={openDetailsDialog} setOpen={setOpenDetailsDialog} productDetails={productDetails} />
      </Suspense>

    </div>
  );
}

export default ShoppingHome;
