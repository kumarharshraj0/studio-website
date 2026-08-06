import React from "react";
import { X } from "lucide-react";

export default function AnnouncementBar({ showAnnouncement, isScrolled, setShowAnnouncement }) {
  if (!showAnnouncement || isScrolled) return null;

  return (
    <div className="w-full bg-[#0F172A] text-white py-2 px-4 text-center relative pointer-events-auto transition-all duration-500">
      <p className="text-[9px] font-semibold uppercase tracking-[0.4em] opacity-90">
        Complimentary Shipping on all Modish Wear drops • limited availability
      </p>
      <button
        onClick={() => setShowAnnouncement(false)}
        className="absolute right-6 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100 transition-opacity"
      >
        <X className="w-3 h-3" />
      </button>
    </div>
  );
}
