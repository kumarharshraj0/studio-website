import { filterOptions } from "@/config";
import { Fragment } from "react";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";
import { Separator } from "../ui/separator";
import { ChevronDown, Filter } from "lucide-react";
import { Slider } from "../ui/slider";

function ProductFilter({ filters, handleFilter, priceRange, setPriceRange }) {
  return (
    <div className="bg-white rounded-[2rem] p-8 shadow-[0_15px_50px_rgba(0,0,0,0.03)] border border-gray-100/50 space-y-10">
      {/* Title Section */}
      <div className="flex items-center gap-3 pb-2">
        <Filter className="w-5 h-5 text-gray-900 stroke-[1.5]" />
        <h2 className="text-xl font-bold tracking-tighter uppercase text-gray-900">Filters</h2>
      </div>

      <div className="space-y-10">
        {Object.keys(filterOptions).map((keyItem) => (
          <Fragment key={keyItem}>
            <div className="space-y-6">
              <div className="flex items-center justify-between cursor-pointer group">
                <h3 className="text-[13px] font-bold text-gray-900 uppercase tracking-[0.2em] group-hover:text-black transition-colors">
                  {keyItem}
                </h3>
                <ChevronDown className="w-4 h-4 text-gray-300 group-hover:text-gray-900 transition-all" />
              </div>
              
              <div className="flex flex-wrap gap-2">
                {filterOptions[keyItem].map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleFilter(keyItem, option.id)}
                    className={`px-5 py-2.5 rounded-full text-[11px] font-bold transition-all duration-300 border ${
                      filters &&
                      filters[keyItem] &&
                      filters[keyItem].indexOf(option.id) > -1
                        ? "bg-gray-900 text-white border-gray-900 shadow-md scale-105"
                        : "bg-white text-gray-500 border-gray-100 hover:border-gray-900 hover:text-gray-900"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
            <Separator className="bg-gray-50" />
          </Fragment>
        ))}

        {/* Price Range Section */}
        <div className="space-y-8">
           <div className="flex items-center justify-between">
              <h3 className="text-[13px] font-bold text-gray-900 uppercase tracking-[0.2em]">
                Price Range
              </h3>
              <span className="text-[13px] font-bold text-gray-900">₹{priceRange[0] || 50000}</span>
           </div>
           
           <div className="px-2">
             <Slider 
                defaultValue={[0]} 
                max={50000} 
                step={100}
                onValueChange={(value) => setPriceRange(value)}
                className="cursor-pointer"
             />
           </div>

           <div className="flex justify-between items-center text-[10px] font-bold text-gray-300 uppercase tracking-widest">
              <span>Min ₹0</span>
              <span>Max ₹50,000</span>
           </div>
        </div>
      </div>
    </div>
  );
}

export default ProductFilter;
