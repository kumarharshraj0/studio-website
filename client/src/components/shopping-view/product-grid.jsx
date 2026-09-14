import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import ShoppingProductTile from "@/components/shopping-view/product-tile";

export default function ProductGrid({ filteredProducts, handleGetProductDetails, handleAddtoCart }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8"
    >
      <AnimatePresence mode="popLayout">
        {filteredProducts?.length > 0 ? (
          filteredProducts.map((product, idx) => (
            <motion.div
              key={product._id}
              layout
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: (idx % 4) * 0.05, duration: 0.5 }}
            >
              <ShoppingProductTile
                product={product}
                handleGetProductDetails={handleGetProductDetails}
                handleAddtoCart={handleAddtoCart}
                index={idx}
              />

            </motion.div>
          ))
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="col-span-full py-20 text-center"
          >
            <p className="text-gray-400 font-medium italic">No products found matching your search.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
