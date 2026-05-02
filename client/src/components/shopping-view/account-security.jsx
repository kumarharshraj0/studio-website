import React from "react";
import { Package, ChevronRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AccountSecurity({ navigate }) {
  return (
    <div className="space-y-8">
      <div 
        onClick={() => navigate("/shop/account", { state: { activeTab: 'orders' }})}
        className="bg-white rounded-[3rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.02)] border border-gray-50 group cursor-pointer hover:-translate-y-1 transition-all duration-500"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="h-16 w-16 rounded-[1.5rem] bg-gray-50 flex items-center justify-center group-hover:bg-gray-900 group-hover:text-white transition-all">
              <Package className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-gray-900 uppercase tracking-tight">Orders</h3>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Manage your past orders</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-200 group-hover:text-gray-900 transition-colors" />
        </div>
      </div>

      <div className="bg-[#0F172A] rounded-[3.5rem] p-10 md:p-12 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-44 h-44 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl" />
        <div className="relative z-10 space-y-8">
          <div className="space-y-2">
            <p className="text-[9px] font-bold text-gray-500 uppercase tracking-[0.4em]">Security Tier</p>
            <h3 className="text-3xl font-outfit font-bold uppercase tracking-tighter">Secure Account</h3>
          </div>
          <p className="text-xs text-gray-400 font-medium leading-relaxed max-w-[240px]">
            Your account is protected with industry-standard encryption and protocols.
          </p>
          <Button className="h-14 px-8 rounded-2xl bg-white text-gray-900 font-bold uppercase text-[10px] tracking-widest hover:bg-gray-100 transition-all">
            View Privacy Policy
          </Button>
          <div className="absolute bottom-10 right-10 opacity-10">
            <ShieldCheck className="w-24 h-24" />
          </div>
        </div>
      </div>
    </div>
  );
}
