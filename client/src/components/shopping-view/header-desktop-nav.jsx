import React from "react";
import { Link } from "react-router-dom";
import { shoppingViewHeaderMenuItems } from "@/config";

const DesktopNav = React.memo(({ pathname }) => {
  return (
    <nav className="hidden lg:flex items-center gap-4 xl:gap-8">
      {shoppingViewHeaderMenuItems.map((item) => (
        <Link
          key={item.id}
          to={item.path}
          onMouseEnter={() => {
            // Prefetch the component chunk on hover
            if (item.path.includes("listing")) import("../../pages/shopping-view/listing");
            if (item.path.includes("checkout")) import("../../pages/shopping-view/checkout");
            if (item.path.includes("account")) import("../../pages/shopping-view/account");
            if (item.path.includes("home")) import("../../pages/shopping-view/home");
          }}
          className={`relative text-[10px] font-bold uppercase tracking-[0.12em] xl:tracking-[0.3em] transition-all duration-500 py-1 ${
            pathname === item.path ? "text-gray-900" : "text-gray-600 hover:text-gray-900"
          }`}
        >
          {item.label}
          <span
            className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-[1.5px] bg-gray-900 transition-all duration-500 rounded-full ${
              pathname === item.path ? "w-4" : "w-0 group-hover:w-4"
            }`}
          />
        </Link>
      ))}
    </nav>
  );
});
export default DesktopNav;
