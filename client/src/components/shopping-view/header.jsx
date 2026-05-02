import React from "react";
import { Link } from "react-router-dom";
import { useHeader } from "@/hooks/use-header";
import AnnouncementBar from "./header-announcement";
import DesktopNav from "./header-desktop-nav";
import HeaderActions from "./header-actions";
import MobileNav from "./header-mobile-nav";

const ShoppingHeader = React.memo(() => {
  const {
    isAuthenticated, user, cartItems, wishlistItems,
    openCartSheet, setOpenCartSheet, isScrolled,
    showAnnouncement, setShowAnnouncement, handleLogout,
    navigate, location
  } = useHeader();

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center w-full pointer-events-none">
      <AnnouncementBar 
        showAnnouncement={showAnnouncement} 
        isScrolled={isScrolled} 
        setShowAnnouncement={setShowAnnouncement} 
      />

      <header className={`pointer-events-auto transition-all duration-700 ease-in-out mt-4 md:mt-6 mx-auto w-[94%] md:w-[92%] lg:w-[94%] xl:w-[88%] 2xl:w-[85%] max-w-7xl rounded-[2rem] border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.15)] overflow-hidden ${
        isScrolled ? "h-16 bg-white/10 backdrop-blur-2xl" : "h-20 bg-white/5 backdrop-blur-2xl"
      }`}>
        <div className="h-full flex items-center justify-between px-6 md:px-10 lg:px-12">
          <Link to="/shop/home" className="group">
            <span className="text-2xl font-serif font-bold tracking-[-0.05em] text-gray-900 transition-transform duration-500 group-hover:scale-105 inline-block">
              Studio<span className="text-[#A0522D]">.</span>
            </span>
          </Link>

          <DesktopNav pathname={location.pathname} />

          <HeaderActions 
            isAuthenticated={isAuthenticated}
            user={user}
            cartItems={cartItems}
            wishlistItems={wishlistItems}
            openCartSheet={openCartSheet}
            setOpenCartSheet={setOpenCartSheet}
            handleLogout={handleLogout}
            navigate={navigate}
          />

          <MobileNav 
            isAuthenticated={isAuthenticated}
            user={user}
            cartItems={cartItems}
            wishlistItems={wishlistItems}
            openCartSheet={openCartSheet}
            setOpenCartSheet={setOpenCartSheet}
            handleLogout={handleLogout}
            navigate={navigate}
          />
        </div>
      </header>
    </div>
  );
});

export default ShoppingHeader;

