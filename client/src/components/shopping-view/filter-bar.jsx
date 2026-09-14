import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem } from "@/components/ui/dropdown-menu";
import { ArrowUpDown, Search, X, Filter } from "lucide-react";

const FilterBar = React.memo(({ keyword, setKeyword, sort, sortOptions, handleSort, filteredProducts, onFilterClick }) => {
  return (
    <div className="space-y-8 pb-8 border-b border-gray-100">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl md:text-4xl tracking-tight whitespace-nowrap">
            <span className="font-normal text-gray-400 uppercase">Browse</span>{" "}
            <span className="font-semibold text-gray-900 uppercase">Modish Wear</span>
          </h1>
          <div className="h-[1px] w-12 md:w-24 bg-gray-900 opacity-20 hidden md:block" />
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full xl:w-auto flex-1 xl:justify-end">
          {/* Search Input */}
          <div className="relative flex-1 w-full max-w-md">
            <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400 group-focus-within:text-gray-900 transition-colors" />
            <Input
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search for collections, brands, or styles..."
              className="h-12 pl-12 pr-12 rounded-2xl border-gray-200 bg-white shadow-sm focus:ring-1 focus:ring-gray-900 focus:border-gray-900 transition-all placeholder:text-gray-400 text-sm font-medium"
            />
            {keyword && (
              <button
                onClick={() => setKeyword("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-900 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
        {/* Sort Dropdown */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Button
            variant="outline"
            className="lg:hidden h-12 rounded-2xl border-gray-200 font-semibold text-[11px] flex items-center gap-2 px-4 uppercase tracking-wider bg-white shadow-sm"
            onClick={onFilterClick}
          >
            <Filter className="w-3.5 h-3.5" />
            Filters
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="h-12 rounded-2xl border-gray-200 font-semibold text-[11px] flex items-center gap-4 px-6 min-w-[180px] justify-between uppercase tracking-wider bg-white shadow-sm"
              >
                Sort: {sortOptions.find((o) => o.id === sort)?.label}
                <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[200px] rounded-[1.5rem] border-gray-100 shadow-2xl p-2 bg-white">
              <DropdownMenuRadioGroup value={sort} onValueChange={handleSort}>
                {sortOptions.map((sortItem) => (
                  <DropdownMenuRadioItem
                    key={sortItem.id}
                    value={sortItem.id}
                    className="rounded-xl py-2.5 px-4 text-[11px] font-semibold cursor-pointer hover:bg-gray-50 uppercase tracking-tight"
                  >
                    {sortItem.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        </div>
      </div>
      {/* Results Count */}
      <div className="flex items-center gap-2">
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
          Showing {keyword ? `${keyword} - ` : ""}{filteredProducts?.length} Results
        </p>
      </div>
    </div>
  );
});

export default FilterBar;

