import { Button } from "@/components/ui/button";
import { Loader2, CreditCard } from "lucide-react";

export function OrderPreview({ items, totalAmount }) {
  return (
    <div className="bg-white rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.05)] p-8 md:p-10 border border-gray-50">
      <h2 className="text-2xl font-serif font-bold text-gray-900 mb-8 uppercase tracking-tight">Order Preview</h2>
      <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-2 no-scrollbar">
        {items.map((item) => (
          <div key={item.productId} className="flex gap-4 items-center">
            <div className="w-16 h-16 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-gray-900 text-sm truncate">{item.title}</h4>
              <p className="text-xs text-gray-400 uppercase tracking-tighter">Qty: {item.quantity}</p>
            </div>
            <p className="font-bold text-gray-900 text-sm">₹{((item.salePrice > 0 ? item.salePrice : item.price) * item.quantity).toFixed(2)}</p>
          </div>
        ))}
      </div>
      <div className="h-px bg-gray-50 my-6" />
      <div className="flex justify-between items-end">
        <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Grand Total</span>
        <span className="text-3xl font-serif font-bold text-gray-900 leading-none">₹{totalAmount.toFixed(2)}</span>
      </div>
    </div>
  );
}

export function CheckoutActions({ onInitiatePayment, isLoading, isDisabled }) {
  return (
    <div className="mt-8">
      <Button 
        onClick={onInitiatePayment} 
        disabled={isLoading || isDisabled}
        className="w-full h-16 bg-gray-900 hover:bg-black text-white rounded-2xl font-bold uppercase tracking-[0.2em] text-xs transition-all shadow-lg shadow-gray-200 flex items-center justify-center gap-3"
      >
        {isLoading ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : (
          <>
            <CreditCard className="w-5 h-5" />
            <span>Complete Order</span>
          </>
        )}
      </Button>
      <p className="text-center text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mt-4">
        Secure Payment via Razorpay
      </p>
    </div>
  );
}
