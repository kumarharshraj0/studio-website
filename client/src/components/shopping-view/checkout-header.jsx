import React from "react";
import { CheckCircle2, ChevronRight } from "lucide-react";

export default function CheckoutHeader() {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
      <div className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-outfit font-bold text-gray-900 tracking-tighter uppercase">
          Secure Checkout
        </h1>
        <p className="text-sm font-outfit italic text-gray-400">
          Finalize your acquisition with confidence
        </p>
      </div>
      {/* Stepper */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest opacity-50">
          <CheckCircle2 className="w-3.5 h-3.5" /> Cart
        </div>
        <ChevronRight className="w-3 h-3 text-gray-200" />
        <div className="flex items-center gap-2 text-[10px] font-bold text-gray-900 uppercase tracking-widest relative">
          Shipping
          <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-gray-900" />
        </div>
        <ChevronRight className="w-3 h-3 text-gray-200" />
        <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest opacity-50">
          Payment
        </div>
      </div>
    </div>
  );
}
