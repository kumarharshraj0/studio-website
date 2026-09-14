import SEO from "../../components/seo";
import React from "react";
import ProductDetailsDialog from "@/components/shopping-view/product-details";
import ProductFilter from "@/components/shopping-view/filter";
import FilterBar from "@/components/shopping-view/filter-bar";
import ProductGrid from "@/components/shopping-view/product-grid";
import { motion } from "framer-motion";
import { useListing } from "@/hooks/use-listing";
import { sortOptions } from "@/config";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Sheet, SheetContent } from "@/components/ui/sheet";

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
    dynamicFilterOptions,
    page,
    setPage,
    totalPages,
    currentPage
  } = useListing();

  const [isMobileFilterOpen, setIsMobileFilterOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-[#F9FAFB] pt-24 md:pt-32">
      <SEO title="Collections" description="Browse our latest collections of streetwear and formal wear." keywords="streetwear, fashion, mens fashion, collection" />
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 py-12 px-6">
        <motion.aside
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden lg:block"
        >
          <ProductFilter
            filters={filters}
            handleFilter={handleFilter}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            filterOptions={dynamicFilterOptions}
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
            onFilterClick={() => setIsMobileFilterOpen(true)}
          />
          <ProductGrid
            filteredProducts={filteredProducts}
            handleGetProductDetails={handleGetProductDetails}
            handleAddtoCart={handleAddtoCart}
          />
          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 pt-10">
              <button 
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors shadow-sm"
              >
                <ChevronLeft className="w-5 h-5 text-gray-900" />
              </button>
              
              <div className="flex items-center gap-2">
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i + 1)}
                    className={`w-10 h-10 flex items-center justify-center rounded-full text-sm font-bold transition-all shadow-sm ${currentPage === i + 1 ? 'bg-gray-900 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              <button 
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors shadow-sm"
              >
                <ChevronRight className="w-5 h-5 text-gray-900" />
              </button>
            </div>
          )}
        </main>
      </div>
      <ProductDetailsDialog
        open={openDetailsDialog}
        setOpen={setOpenDetailsDialog}
        productDetails={productDetails}
      />
      <Sheet open={isMobileFilterOpen} onOpenChange={setIsMobileFilterOpen}>
        <SheetContent side="left" className="w-[300px] sm:w-[350px] overflow-y-auto bg-white p-6">
          <ProductFilter
            filters={filters}
            handleFilter={handleFilter}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            filterOptions={dynamicFilterOptions}
          />
        </SheetContent>
      </Sheet>
    </div>
  );
}

export default ShoppingListing;
