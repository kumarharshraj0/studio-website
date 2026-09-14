import { Outlet } from "react-router-dom";
import ShoppingHeader from "./header";
import Footer from "./footer";
import BottomNav from "./bottom-nav";

function ShoppingLayout() {
  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* common header */}
      <ShoppingHeader />
      <main className="flex flex-col w-full pt-16 md:pt-20 pb-20 md:pb-0 flex-grow">
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
}

export default ShoppingLayout;
