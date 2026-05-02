import React from "react";
import { Sheet } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ShoppingCart, User, LogOut, LayoutDashboard, ChevronDown, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import UserCartWrapper from "./cart-wrapper";

export default function HeaderActions({
  isAuthenticated, user, cartItems, wishlistItems,
  openCartSheet, setOpenCartSheet, handleLogout, navigate
}) {
  return (
    <div className="hidden lg:flex items-center gap-4 xl:gap-7">
      <button 
        onClick={() => navigate('/shop/wishlist')}
        className="text-gray-600 hover:text-gray-900 transition-all duration-300 hover:scale-110 relative group"
      >
        <Heart className={`w-5 h-5 ${wishlistItems?.items?.length > 0 ? "fill-[#A0522D] text-[#A0522D]" : "stroke-[1.4]"}`} />
        <span className="absolute -top-1.5 -right-1.5 h-3.5 w-3.5 bg-[#A0522D] text-white text-[7px] font-bold rounded-full flex items-center justify-center border border-white">
          {wishlistItems?.items?.length || 0}
        </span>
      </button>

      <Sheet open={openCartSheet} onOpenChange={() => setOpenCartSheet(false)}>
        <button onClick={() => setOpenCartSheet(true)} className="relative text-gray-600 hover:text-gray-900 transition-all duration-300 hover:scale-110">
          <ShoppingCart className="w-5 h-5 stroke-[1.4]" />
          <span className="absolute -top-1.5 -right-1.5 h-4 w-4 bg-gray-900 text-white text-[8px] font-bold rounded-full flex items-center justify-center border border-white shadow-sm">
            {cartItems?.items?.length || 0}
          </span>
        </button>
        <UserCartWrapper cartItems={cartItems} setOpenCartSheet={setOpenCartSheet} />
      </Sheet>

      <div className="h-5 w-[1.5px] bg-gray-200 mx-2" />

      {isAuthenticated ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex items-center gap-2.5 cursor-pointer group">
              <Avatar className="h-9 w-9 border-2 border-white shadow-md transition-all duration-500 group-hover:border-gray-900/10">
                <AvatarFallback className="bg-gray-900 text-white font-bold text-[11px]">
                  {user?.userName?.[0]?.toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400 group-data-[state=open]:rotate-180 transition-transform" />
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="bottom" align="end" className="w-64 rounded-[2rem] p-4 border border-white shadow-[0_25px_60px_rgba(0,0,0,0.12)] bg-white mt-4">
            <div className="px-3 py-3 mb-2 bg-gray-50 rounded-2xl">
              <p className="text-[12px] font-bold text-gray-900 uppercase tracking-widest">{user?.userName}</p>
              <p className="text-[10px] font-medium text-gray-400 mt-0.5">{user?.email}</p>
            </div>
            <div className="space-y-0.5">
              {user?.role === 'admin' && (
                <DropdownMenuItem onClick={() => navigate("/admin/dashboard")} className="rounded-xl py-3 px-3 cursor-pointer group hover:bg-gray-50 outline-none">
                  <LayoutDashboard className="mr-3 h-4 w-4 text-gray-400 group-hover:text-gray-900 transition-colors" />
                  <span className="text-[12px] font-semibold text-gray-600 group-hover:text-gray-900 transition-colors">Admin Dashboard</span>
                </DropdownMenuItem>
              )}
              <DropdownMenuItem onClick={() => navigate("/shop/account")} className="rounded-xl py-3 px-3 cursor-pointer group hover:bg-gray-50 outline-none">
                <User className="mr-3 h-4 w-4 text-gray-400 group-hover:text-gray-900 transition-colors" />
                <span className="text-[12px] font-semibold text-gray-600 group-hover:text-gray-900 transition-colors">Personal Profile</span>
              </DropdownMenuItem>
              <Separator className="bg-gray-50 my-2 mx-1" />
              <DropdownMenuItem onClick={handleLogout} className="rounded-xl py-3 px-3 cursor-pointer group hover:bg-red-50 text-red-500 transition-colors outline-none">
                <LogOut className="mr-3 h-4 w-4" />
                <span className="text-[12px] font-semibold">Terminate Session</span>
              </DropdownMenuItem>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <Button onClick={() => navigate("/auth/login")} className="h-10 rounded-full bg-gray-900 px-8 font-bold uppercase text-[10px] tracking-[0.25em] text-white hover:bg-black transition-all">
          Access
        </Button>
      )}
    </div>
  );
}
