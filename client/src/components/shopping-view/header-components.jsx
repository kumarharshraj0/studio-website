import { shoppingViewHeaderMenuItems } from "@/config";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ShoppingCart, User, LogOut, LayoutDashboard } from "lucide-react";
import UserCartWrapper from "./cart-wrapper";
import { Sheet } from "@/components/ui/sheet";

export function MenuItems({ onNavigate }) {
  const location = useLocation();
  return (
    <nav className="flex flex-col mb-3 lg:mb-0 lg:items-center gap-6 lg:flex-row">
      {shoppingViewHeaderMenuItems.map((item) => (
        <Link
          key={item.id}
          to={item.path}
          onClick={() => onNavigate?.(item.path)}
          className="text-sm font-medium cursor-pointer"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function HeaderUserActions({ user, cartItems, onLogout, onNavigate, openCart, setOpenCart }) {
  return (
    <div className="flex lg:items-center lg:flex-row flex-col gap-4">
      <Sheet open={openCart} onOpenChange={() => setOpenCart(false)}>
        <Button onClick={() => setOpenCart(true)} variant="outline" size="icon" className="relative">
          <ShoppingCart className="w-6 h-6" />
          <span className="absolute top-[-5px] right-[2px] font-bold text-sm">
            {cartItems.length}
          </span>
        </Button>
        <UserCartWrapper cartItems={cartItems} setOpenCartSheet={setOpenCart} />
      </Sheet>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Avatar className="bg-black cursor-pointer">
            <AvatarFallback className="bg-black text-white font-extrabold">
              {user?.userName?.[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="right" className="w-56">
          <DropdownMenuLabel>Logged in as {user?.userName}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {user?.role === 'admin' && (
            <DropdownMenuItem onClick={() => onNavigate("/admin/dashboard")} className="cursor-pointer">
              <LayoutDashboard className="mr-2 h-4 w-4" />
              Admin Dashboard
            </DropdownMenuItem>
          )}
          <DropdownMenuItem onClick={() => onNavigate("/shop/account")} className="cursor-pointer">
            <User className="mr-2 h-4 w-4" />
            Account
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={onLogout} className="cursor-pointer">
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
