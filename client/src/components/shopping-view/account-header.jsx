import React from "react";
import { Camera } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function AccountHeader({ user }) {
  return (
    <div className="bg-white border-b border-gray-50 pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center md:items-end gap-6 md:gap-8">
          <div className="relative">
            <div className="h-32 w-32 md:h-44 md:w-44 rounded-[2.5rem] md:rounded-[3rem] overflow-hidden bg-gray-50 shadow-2xl border-4 border-white">
              <Avatar className="h-full w-full rounded-none">
                <AvatarFallback className="bg-gray-100 text-gray-900 font-bold text-2xl md:text-4xl">
                  {user?.userName?.[0]?.toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </div>
            <Button size="icon" className="absolute -bottom-1 -right-1 md:-bottom-2 md:-right-2 h-10 w-10 md:h-12 md:w-12 rounded-xl md:rounded-2xl bg-[#0F172A] text-white shadow-xl hover:scale-105 transition-transform">
              <Camera className="w-4 h-4 md:w-5 md:h-5" />
            </Button>
          </div>

          <div className="flex-1 text-center md:text-left space-y-4 pb-2">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 uppercase tracking-tighter">
                {user?.userName}
              </h1>
              <Badge variant="secondary" className="bg-blue-50 text-blue-600 border-none px-3 py-1 text-[10px] font-bold uppercase tracking-widest">Verified</Badge>
            </div>
            <p className="text-gray-400 font-medium">{user?.email}</p>
            <Badge className="bg-[#0F172A] text-white border-none px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest">
              {user?.role}
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
}
