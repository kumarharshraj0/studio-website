import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash, ShoppingBag } from "lucide-react";

export function CartItemContent({ item, onUpdateQuantity, onDeleteItem }) {
  return (
    <div className="flex items-center gap-6 py-6 border-b last:border-0 group">
      <div className="relative w-24 h-24 rounded-2xl overflow-hidden bg-gray-50 flex-shrink-0">
        <img src={item?.image} alt={item?.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-gray-900 mb-1 truncate">{item?.title}</h3>
        <p className="text-sm text-gray-500 mb-3 uppercase tracking-tighter">Unit Price: ₹{item?.salePrice > 0 ? item.salePrice : item?.price}</p>
        <div className="flex items-center gap-3">
          <div className="flex items-center border border-gray-100 rounded-full bg-white p-1">
            <Button variant="ghost" size="icon" disabled={item?.quantity === 1} onClick={() => onUpdateQuantity(item.productId, item.quantity, "minus")} className="h-8 w-8 rounded-full hover:bg-gray-50"><Minus className="w-3 h-3" /></Button>
            <span className="w-10 text-center font-bold text-sm">{item?.quantity}</span>
            <Button variant="ghost" size="icon" onClick={() => onUpdateQuantity(item.productId, item.quantity, "plus")} className="h-8 w-8 rounded-full hover:bg-gray-50"><Plus className="w-3 h-3" /></Button>
          </div>
          <Button variant="ghost" size="icon" onClick={() => onDeleteItem(item.productId)} className="h-10 w-10 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"><Trash className="w-4 h-4" /></Button>
        </div>
      </div>
      <div className="text-right hidden sm:block">
        <p className="font-bold text-lg text-gray-900">₹{((item?.salePrice > 0 ? item.salePrice : item?.price) * item?.quantity).toFixed(2)}</p>
      </div>
    </div>
  );
}

export function CartSummary({ totalAmount, onCheckout, onContinueShopping }) {
  return (
    <div className="bg-white rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.05)] p-8 md:p-10 sticky top-32 border border-gray-50">
      <h2 className="text-2xl font-serif font-bold text-gray-900 mb-8 uppercase tracking-tight">Order Summary</h2>
      <div className="space-y-4 mb-8">
        <div className="flex justify-between text-gray-500"><span className="text-sm font-bold uppercase tracking-widest">Subtotal</span><span className="font-bold text-gray-900">₹{totalAmount.toFixed(2)}</span></div>
        <div className="flex justify-between text-gray-500"><span className="text-sm font-bold uppercase tracking-widest">Shipping</span><span className="text-green-600 font-bold uppercase text-xs tracking-widest">Free</span></div>
        <div className="h-px bg-gray-100 my-4" />
        <div className="flex justify-between items-end"><span className="text-lg font-bold text-gray-900 uppercase tracking-tight">Total</span><span className="text-3xl font-serif font-bold text-gray-900 leading-none">₹{totalAmount.toFixed(2)}</span></div>
      </div>
      <Button onClick={onCheckout} className="w-full h-14 bg-gray-900 hover:bg-black text-white rounded-2xl font-bold uppercase tracking-[0.2em] text-xs transition-all shadow-lg shadow-gray-200">Proceed to Checkout</Button>
      <button onClick={onContinueShopping} className="w-full mt-6 text-[10px] font-bold text-gray-400 uppercase tracking-[0.25em] hover:text-gray-900 transition-colors">← Continue Shopping</button>
    </div>
  );
}

export function EmptyCart({ onContinueShopping }) {
  return (
    <div className="py-24 text-center bg-white rounded-[3rem] shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-50">
      <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-200"><ShoppingBag className="w-10 h-10" /></div>
      <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2 uppercase tracking-tight">Your cart is empty</h3>
      <p className="text-gray-500 mb-8 max-w-xs mx-auto">Looks like you haven't added anything to your cart yet.</p>
      <Button onClick={onContinueShopping} className="bg-gray-900 hover:bg-black text-white px-10 rounded-full h-12 font-bold uppercase tracking-widest text-xs transition-all">Start Shopping</Button>
    </div>
  );
}
