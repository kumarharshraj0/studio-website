import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Search, SlidersHorizontal } from "lucide-react";
import { sortOptions } from "@/config";
import ShoppingProductTile from "./product-tile";

export function ListingHeader({ keyword, setKeyword, sort, setSort }) {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12">
      <div>
        <h1 className="text-3xl md:text-4xl font-outfit font-bold text-gray-900 mb-4 tracking-tight uppercase">Swiftmart Collection</h1>
        <p className="text-gray-500 text-lg">Browse our curated collection of premium products</p>
      </div>
      <div className="flex items-center gap-4 w-full md:w-auto">
        <div className="relative flex-1 md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="Search collection..." className="pl-12 py-6 rounded-2xl border-none shadow-sm bg-white" />
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="rounded-2xl py-6 px-6 flex items-center gap-2 border-none shadow-sm bg-white">
              <SlidersHorizontal className="h-4 w-4" />
              <span className="font-bold text-sm text-gray-700">Sort By</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[200px] rounded-2xl p-2 shadow-xl border-none">
            <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
              {sortOptions.map((item) => (
                <DropdownMenuRadioItem key={item.id} value={item.id} className="rounded-xl py-3 font-medium cursor-pointer">
                  {item.label}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

export function ListingGrid({ products, isLoading, onGetDetails, onAddToCart }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="space-y-3 animate-pulse">
            <div className="aspect-square bg-gray-100 rounded-2xl" />
            <div className="h-4 w-3/4 bg-gray-100 rounded-lg mx-1" />
            <div className="h-4 w-1/4 bg-gray-50 rounded-lg mx-1" />
          </div>
        ))}
      </div>
    );
  }

  if (!products?.length) {
    return (
      <div className="py-32 text-center bg-white rounded-[3rem] border border-dashed border-gray-200">
        <Search className="w-16 h-16 text-gray-200 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-gray-900">No products found</h3>
        <p className="text-gray-500 mt-2">Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
      {products.map((item, index) => (
        <ShoppingProductTile 
          key={item._id} 
          product={item} 
          index={index}
          handleGetProductDetails={onGetDetails} 
          handleAddtoCart={onAddToCart} 
        />
      ))}
    </div>

  );
}
