import React from "react";
import ProductDetailsDialog from "@/components/shopping-view/product-details";
import ProductFilter from "@/components/shopping-view/filter";
import FilterBar from "@/components/shopping-view/filter-bar";
import ProductGrid from "@/components/shopping-view/product-grid";
import { motion } from "framer-motion";
import { useListing } from "@/hooks/use-listing";
import { sortOptions } from "@/config";

function ShoppingListing() {
  const {
    filters,
    handleFilter,
    sort,
    handleSort,
    priceRange,
    setPriceRange,
    keyword,
    setKeyword,
    openDetailsDialog,
    setOpenDetailsDialog,
    productDetails,
    filteredProducts,
    handleGetProductDetails,
    handleAddtoCart,
  } = useListing();

  return (
    <div className="min-h-screen bg-[#F9FAFB] pt-24 md:pt-32">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-[300px_1fr] gap-12 py-12 px-6">
        <motion.aside
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden md:block"
        >
          <ProductFilter
            filters={filters}
            handleFilter={handleFilter}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
          />
        </motion.aside>

        <main className="space-y-10">
          <FilterBar
            keyword={keyword}
            setKeyword={setKeyword}
            sort={sort}
            sortOptions={sortOptions}
            handleSort={handleSort}
            filteredProducts={filteredProducts}
          />
          <ProductGrid
            filteredProducts={filteredProducts}
            handleGetProductDetails={handleGetProductDetails}
            handleAddtoCart={handleAddtoCart}
          />
        </main>
      </div>
      <ProductDetailsDialog
        open={openDetailsDialog}
        setOpen={setOpenDetailsDialog}
        productDetails={productDetails}
      />
    </div>
  );
}

export default ShoppingListing;
