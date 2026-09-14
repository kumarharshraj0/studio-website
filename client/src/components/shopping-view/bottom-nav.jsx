import React from "react";
import { Link } from "react-router-dom";
import { Home, Grid, ShoppingCart, User } from "lucide-react";
import { useHeader } from "@/hooks/use-header";
import { Sheet } from "@/components/ui/sheet";
import UserCartWrapper from "./cart-wrapper";

export default function BottomNav() {
  const {
    isAuthenticated,
    cartItems,
    openCartSheet,
    setOpenCartSheet,
    navigate,
    location
  } = useHeader();

  const isActive = (path) => path === '/' ? location.pathname === '/' : location.pathname.includes(path);

  return (
    <>
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-t border-gray-100 shadow-[0_-5px_20px_rgba(0,0,0,0.05)] pb-safe">
        <div className="flex justify-around items-center h-16 px-4">
          <Link 
            to="/" 
            className={`flex flex-col items-center gap-1 transition-colors ${isActive('/') ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Home className="w-6 h-6 stroke-[1.5]" />
            <span className="text-[10px] font-medium tracking-wide">Home</span>
          </Link>

          <Link 
            to="/listing" 
            className={`flex flex-col items-center gap-1 transition-colors ${isActive('/listing') ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Grid className="w-6 h-6 stroke-[1.5]" />
            <span className="text-[10px] font-medium tracking-wide">Shop</span>
          </Link>

          <button 
            onClick={() => setOpenCartSheet(true)}
            className={`relative flex flex-col items-center gap-1 transition-colors ${openCartSheet ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <div className="relative">
              <ShoppingCart className="w-6 h-6 stroke-[1.5]" />
              {cartItems?.items?.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 h-4 w-4 bg-[#4f46e5] text-white text-[8px] font-bold rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                  {cartItems.items.length}
                </span>
              )}
            </div>
            <span className="text-[10px] font-medium tracking-wide">Cart</span>
          </button>

          <Link 
            to={isAuthenticated ? "/account" : "/auth/login"} 
            className={`flex flex-col items-center gap-1 transition-colors ${isActive('/account') ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <User className="w-6 h-6 stroke-[1.5]" />
            <span className="text-[10px] font-medium tracking-wide">Profile</span>
          </Link>
        </div>
      </div>

      <Sheet open={openCartSheet} onOpenChange={() => setOpenCartSheet(false)}>
        <UserCartWrapper cartItems={cartItems} setOpenCartSheet={setOpenCartSheet} />
      </Sheet>
    </>
  );
}
