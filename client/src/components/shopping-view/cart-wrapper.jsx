import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import UserCartItemsContent from "./cart-items-content";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { Separator } from "../ui/separator";

const UserCartWrapper = React.memo(({ cartItems, setOpenCartSheet }) => {
  const navigate = useNavigate();

  const totalCartAmount = useMemo(() => {
    return cartItems?.items && cartItems?.items.length > 0
      ? cartItems.items.reduce(
          (sum, currentItem) =>
            sum +
            (currentItem?.salePrice > 0
              ? currentItem?.salePrice
              : currentItem?.price) *
              currentItem?.quantity,
          0
        )
      : 0;
  }, [cartItems]);

  return (
    <SheetContent className="sm:max-w-md w-full p-0 border-none bg-white shadow-[0_0_100px_rgba(0,0,0,0.1)]">
      <div className="flex flex-col h-full">
        <SheetHeader className="p-8 pb-6 border-b border-gray-50">
          <div className="flex items-center gap-3 mb-2">
            <ShoppingBag className="w-5 h-5 text-gray-900" />
            <p className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.3em]">Your Selection</p>
          </div>
          <SheetTitle className="text-3xl font-outfit font-bold text-gray-900 uppercase tracking-tighter">My Bag.</SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto no-scrollbar p-8 space-y-8">
          {cartItems?.items && cartItems?.items.length > 0 ? (
            cartItems.items.map((item) => (
              <UserCartItemsContent key={item.productId} cartItem={item} />
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center space-y-4 opacity-20">
              <ShoppingBag className="w-16 h-16" />
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Bag is empty</p>
            </div>
          )}
        </div>

        <div className="p-8 bg-gray-50/50 space-y-6">
          <div className="space-y-3">
            <div className="flex justify-between items-end">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Subtotal</span>
              <span className="text-2xl font-bold text-gray-900">₹{totalCartAmount.toLocaleString()}</span>
            </div>
            <p className="text-[9px] font-medium text-gray-400 uppercase tracking-wider italic">Shipping & taxes calculated at checkout</p>
          </div>
          <Button
            onClick={() => {
              navigate("/shop/checkout");
              setOpenCartSheet(false);
            }}
            className="w-full h-16 rounded-2xl bg-[#0F172A] hover:bg-black text-white font-bold uppercase text-[11px] tracking-[0.2em] flex items-center justify-center gap-4 shadow-2xl transition-all active:scale-[0.98]"
          >
            Process Order <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </SheetContent>
  );
});

export default UserCartWrapper;

