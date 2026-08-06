import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import ShoppingProductTile from "@/components/shopping-view/product-tile";

const FeaturedProductsGrid = React.memo(({ productList, handleGetProductDetails, handleAddtoCart, navigate, title = "Arrivals", subtitle = "Latest", label = "Seasonal Drops" }) => {
  return (
    <section className="pt-8 pb-20 md:pt-12 md:pb-24 bg-[#F9FAFB]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-24 space-y-4 overflow-hidden">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-[10px] font-semibold text-gray-400 uppercase tracking-[0.4em]"
          >
            {label}
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: "100%" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-3xl md:text-5xl tracking-tighter"
          >
            <span className="font-normal text-gray-400 uppercase">{subtitle}</span>{" "}
            <span className="font-semibold text-gray-900 uppercase">{title}</span>
          </motion.h2>
        </div>
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-8"
        >
          {productList?.slice(0, 15).map((product, idx) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 5) * 0.1, duration: 0.5 }}
            >
              <ShoppingProductTile product={product} handleGetProductDetails={handleGetProductDetails} handleAddtoCart={handleAddtoCart} />
            </motion.div>
          ))}
        </motion.div>
        <div className="mt-20 text-center">
          <Button onClick={() => navigate('/listing')} variant="outline" className="h-16 px-12 rounded-2xl border-gray-200 text-gray-900 font-semibold uppercase text-[10px] tracking-[0.3em] hover:bg-black hover:text-white transition-all shadow-sm">View All Products</Button>
        </div>
      </div>
    </section>
  );
});

export default FeaturedProductsGrid;

