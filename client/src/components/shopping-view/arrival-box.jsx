import React from "react";
import { Box } from "lucide-react";

export default function ArrivalBox() {
  return (
    <div className="bg-white rounded-[2rem] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-white flex items-center gap-6">
      <div className="h-12 w-12 rounded-2xl bg-gray-50 flex items-center justify-center">
        <Box className="w-5 h-5 text-gray-400" />
      </div>
      <div>
        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em]">
          Estimated Arrival
        </p>
        <p className="text-base font-bold text-gray-900">Apr 27 — Apr 29</p>
      </div>
    </div>
  );
}
