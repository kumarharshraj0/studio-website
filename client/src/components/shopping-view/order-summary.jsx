import React from "react";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ShieldCheck } from "lucide-react";

export default function OrderSummary({
  cartItems,
  totalCartAmount,
  shippingCost,
  grandTotal,
  handleFinalizeOrder,
  isLoading,
}) {
  return (
    <div className="bg-white rounded-[3rem] p-10 md:p-12 shadow-[0_40px_100px_rgba(0,0,0,0.06)] border border-white sticky top-32">
      <h3 className="text-xl font-bold text-gray-900 uppercase tracking-tighter mb-10">
        Order Summary
      </h3>

      <div className="space-y-8 mb-12">
        {cartItems?.items?.map((item) => (
          <div key={item.productId} className="flex gap-5 items-center">
            <div className="w-16 h-16 rounded-[1.5rem] overflow-hidden bg-gray-50 border border-gray-100 flex-shrink-0">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 space-y-1">
              <h4 className="text-[11px] font-bold text-gray-900 uppercase tracking-tight line-clamp-1">
                {item.title}
              </h4>
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                Quantity: {item.quantity}
              </p>
              <p className="text-sm font-bold text-gray-900">
                ₹{(item.price * item.quantity).toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>

      <Separator className="bg-gray-100 mb-8" />

      <div className="space-y-4 mb-10">
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            Subtotal
          </span>
          <span className="text-sm font-bold text-gray-900">
            ₹{totalCartAmount.toLocaleString()}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            Shipping
          </span>
          <span className="text-sm font-bold text-gray-900">
            ₹{shippingCost.toLocaleString()}
          </span>
        </div>
        <div className="flex justify-between items-end pt-4 border-t border-gray-50 mt-4">
          <span className="text-lg font-bold text-gray-900 uppercase tracking-tighter">
            Total
          </span>
          <span className="text-4xl font-bold text-gray-900 tracking-tighter">
            ₹{grandTotal.toLocaleString()}
          </span>
        </div>
      </div>

      <Button
        onClick={handleFinalizeOrder}
        disabled={isLoading}
        className="w-full h-16 rounded-2xl bg-[#0F172A] hover:bg-black text-white font-bold uppercase text-[11px] tracking-[0.25em] mb-8 shadow-xl active:scale-95 transition-all"
      >
        {isLoading ? "Finalizing Transaction..." : "Finalize Order"}
      </Button>

      <div className="space-y-4">
        <div className="flex items-center justify-center gap-2 text-[9px] font-bold text-green-500 uppercase tracking-widest">
          <ShieldCheck className="w-3.5 h-3.5" /> Anti-fraud protection enabled
        </div>
        <p className="text-[8px] text-center text-gray-400 font-medium leading-relaxed px-4">
          By placing this order, you agree to our{" "}
          <span className="text-gray-900 underline underline-offset-2 cursor-pointer">
            Terms of Service
          </span>{" "}
          &{" "}
          <span className="text-gray-900 underline underline-offset-2 cursor-pointer">
            Refund Policy
          </span>
        </p>
      </div>
    </div>
  );
}
