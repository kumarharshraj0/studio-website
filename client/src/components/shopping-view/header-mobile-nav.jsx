import React from "react";
import { Link } from "react-router-dom";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ShoppingCart, User, LogOut, Menu, Heart, X, ArrowUpRight, Instagram, Twitter, Facebook, ChevronDown } from "lucide-react";
import { shoppingViewHeaderMenuItems } from "@/config";
import UserCartWrapper from "./cart-wrapper";

export default function MobileNav({
  isAuthenticated, user, cartItems, wishlistItems,
  openCartSheet, setOpenCartSheet, handleLogout, navigate
}) {
  return (
    <div className="flex lg:hidden items-center gap-6">
      <button onClick={() => navigate('/wishlist')} className="relative text-gray-900">
        <Heart className={`w-5.5 h-5.5 ${wishlistItems?.items?.length > 0 ? "fill-[#4f46e5] text-[#4f46e5]" : "stroke-[1.6]"}`} />
        <span className="absolute -top-1 -right-1 h-3.5 w-3.5 bg-[#4f46e5] text-white text-[7px] font-bold rounded-full flex items-center justify-center">
          {wishlistItems?.items?.length || 0}
        </span>
      </button>

      <Sheet open={openCartSheet} onOpenChange={() => setOpenCartSheet(false)}>
        <button onClick={() => setOpenCartSheet(true)} className="relative text-gray-900 active:scale-90 transition-transform">
          <ShoppingCart className="w-5.5 h-5.5 stroke-[1.6]" />
          <span className="absolute -top-1 -right-1 h-4 w-4 bg-gray-900 text-white text-[8px] font-bold rounded-full flex items-center justify-center">
            {cartItems?.items?.length || 0}
          </span>
        </button>
        <UserCartWrapper cartItems={cartItems} setOpenCartSheet={setOpenCartSheet} />
      </Sheet>

      <button 
        onClick={() => navigate(isAuthenticated ? "/account" : "/auth/login")}
        className="active:scale-90 transition-transform group"
      >
        {isAuthenticated ? (
          <div className="flex items-center gap-2">
            <Avatar className="h-9 w-9 border-2 border-white shadow-md transition-all duration-500 group-hover:border-gray-900/10">
              <AvatarFallback className="bg-gray-900 text-white font-bold text-[11px]">
                {user?.userName?.[0]?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400 transition-transform" />
          </div>
        ) : (
          <div className="h-9 w-9 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center text-gray-400 group-hover:text-gray-900 transition-colors">
            <User className="w-5 h-5 stroke-[1.5]" />
          </div>
        )}
      </button>
      
      <Sheet>
        <SheetTrigger asChild>
          <button className="text-gray-900 focus:outline-none h-10 w-10 flex items-center justify-center rounded-xl bg-gray-50 active:scale-90 transition-all">
            <Menu className="h-6 w-6" />
          </button>
        </SheetTrigger>
        <SheetContent side="right" className="w-full sm:max-w-md p-0 border-l border-gray-100 bg-white flex flex-col h-full shadow-2xl">
           <div className="flex justify-between items-center p-8 border-b border-black/5">
              <span className="text-2xl font-serif font-bold tracking-[-0.05em] text-gray-900 transition-transform duration-500 group-hover:scale-105 inline-block">
                MODISH<span className="text-[#4f46e5]">.</span>
              </span>
              <SheetClose className="h-12 w-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 hover:text-gray-900 transition-colors">
                <X className="w-5 h-5" />
              </SheetClose>
           </div>

           <div className="flex-1 overflow-y-auto px-10 py-12 scroll-smooth">
              <nav className="flex flex-col gap-12">
                {shoppingViewHeaderMenuItems.map((item, index) => (
                  <SheetClose asChild key={item.id}>
                    <Link to={item.path} className="group flex items-end justify-between">
                      <div className="space-y-1">
                         <p className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.4em]">0{index + 1}</p>
                         <h3 className="text-5xl font-outfit font-normal text-gray-900 tracking-tighter group-active:text-[#4f46e5] transition-colors">{item.label}</h3>
                      </div>
                      <ArrowUpRight className="w-8 h-8 text-gray-100 group-hover:text-gray-900 transition-all duration-500 transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                  </SheetClose>
                ))}
              </nav>

              <div className="mt-20 pt-12 border-t border-gray-50 space-y-10">
                 <div className="space-y-4">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Connect with Modish Wear</p>
                    <div className="flex gap-6">
                       <a href="#" className="h-12 w-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-gray-900 hover:text-white transition-all"><Instagram className="w-5 h-5" /></a>
                       <a href="#" className="h-12 w-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-gray-900 hover:text-white transition-all"><Twitter className="w-5 h-5" /></a>
                       <a href="#" className="h-12 w-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-gray-900 hover:text-white transition-all"><Facebook className="w-5 h-5" /></a>
                    </div>
                 </div>

                 {isAuthenticated ? (
                   <div className="bg-gray-50 rounded-[2rem] p-6 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                         <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                            <AvatarFallback className="bg-gray-900 text-white font-bold">{user?.userName?.[0]?.toUpperCase()}</AvatarFallback>
                         </Avatar>
                         <div className="space-y-0.5">
                            <p className="text-sm font-bold text-gray-900">{user?.userName}</p>
                            <p className="text-[10px] font-medium text-gray-400">View Account</p>
                         </div>
                      </div>
                      <SheetClose asChild>
                         <Button onClick={handleLogout} variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-gray-400 hover:text-red-500 transition-colors">
                            <LogOut className="w-5 h-5" />
                         </Button>
                      </SheetClose>
                   </div>
                 ) : (
                   <SheetClose asChild>
                      <Button onClick={() => navigate("/auth/login")} className="w-full h-16 rounded-2xl bg-gray-900 text-white font-bold uppercase text-[11px] tracking-widest hover:bg-black transition-all">Secure Access</Button>
                   </SheetClose>
                 )}
              </div>
           </div>

           <div className="p-10 text-center">
              <p className="text-[9px] font-bold text-gray-300 uppercase tracking-[0.3em]">© 2024 Modish Wear</p>
           </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
