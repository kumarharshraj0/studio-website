import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import ShoppingProductTile from "./product-tile";

export function SearchBar({ value, onChange }) {
  return (
    <div className="flex justify-center mb-12">
      <div className="w-full max-w-3xl relative">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-16 pl-14 pr-6 rounded-[2rem] border-none shadow-[0_10px_40px_rgba(0,0,0,0.05)] bg-white text-lg placeholder:text-gray-300 focus-visible:ring-gray-900 transition-all"
          placeholder="Search for products, brands and categories..."
        />
      </div>
    </div>
  );
}

export function SearchResults({ results, isLoading, onGetDetails, onAddToCart, keyword }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="space-y-3 animate-pulse">
            <div className="aspect-square bg-gray-100 rounded-2xl" />
            <div className="h-4 w-3/4 bg-gray-100 rounded-lg mx-1" />
          </div>
        ))}
      </div>
    );
  }

  if (keyword.length > 3 && !results.length) {
    return (
      <div className="py-32 text-center bg-white rounded-[3rem] shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-50">
        <Search className="w-16 h-16 text-gray-200 mx-auto mb-4" />
        <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2 uppercase tracking-tight">No results found</h3>
        <p className="text-gray-500">We couldn't find anything matching "{keyword}"</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {results.map((item) => (
        <ShoppingProductTile
          key={item._id}
          product={item}
          handleGetProductDetails={onGetDetails}
          handleAddtoCart={onAddToCart}
        />
      ))}
    </div>
  );
}
