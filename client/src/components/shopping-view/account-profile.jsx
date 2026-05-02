import React from "react";
import { User, Mail, Shield, Key, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AccountProfile({ user, handleLogout }) {
  return (
    <div className="bg-white rounded-[2.5rem] md:rounded-[3.5rem] p-6 md:p-14 shadow-[0_30px_70px_rgba(0,0,0,0.03)] border border-gray-50 space-y-10 md:space-y-12">
      <div className="flex items-center gap-4">
        <div className="h-10 w-10 md:h-12 md:w-12 rounded-xl md:rounded-2xl bg-gray-50 flex items-center justify-center">
          <User className="w-5 h-5 text-gray-900" />
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 uppercase tracking-tight">Account Details</h2>
      </div>

      <div className="space-y-8">
        <div className="flex items-start gap-6 group">
          <div className="h-10 w-10 rounded-xl bg-gray-50 flex items-center justify-center group-hover:bg-gray-100 transition-colors">
            <User className="w-4 h-4 text-gray-300" />
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Full Name</p>
            <p className="text-lg font-bold text-gray-900">{user?.userName}</p>
          </div>
        </div>
        <div className="flex items-start gap-6 group">
          <div className="h-10 w-10 rounded-xl bg-gray-50 flex items-center justify-center group-hover:bg-gray-100 transition-colors">
            <Mail className="w-4 h-4 text-gray-300" />
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Email</p>
            <p className="text-lg font-bold text-gray-900">{user?.email}</p>
          </div>
        </div>
        <div className="flex items-start gap-6 group">
          <div className="h-10 w-10 rounded-xl bg-gray-50 flex items-center justify-center group-hover:bg-gray-100 transition-colors">
            <Shield className="w-4 h-4 text-gray-300" />
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Role</p>
            <p className="text-lg font-bold text-gray-900 uppercase">{user?.role}</p>
          </div>
        </div>
      </div>

      <div className="pt-8 flex flex-wrap items-center gap-6">
        <Button variant="outline" className="h-16 px-10 rounded-2xl border-gray-100 font-bold uppercase text-[10px] tracking-widest flex items-center gap-3 hover:bg-gray-50 transition-all">
          <Key className="w-4 h-4" /> Change Password
        </Button>
        <Button onClick={handleLogout} variant="ghost" className="h-16 px-6 text-red-500 font-bold uppercase text-[10px] tracking-widest flex items-center gap-3 hover:bg-red-50 hover:text-red-600 transition-all">
          <LogOut className="w-4 h-4" /> Logout
        </Button>
      </div>
    </div>
  );
}
