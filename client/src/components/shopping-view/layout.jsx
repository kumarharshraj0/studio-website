import { Outlet } from "react-router-dom";
import ShoppingHeader from "./header";
import Footer from "./footer";

function ShoppingLayout() {
  return (
    <div className="flex flex-col bg-white">
      {/* common header */}
      <ShoppingHeader />
      <main className="flex flex-col w-full pt-20 md:pt-28">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default ShoppingLayout;
