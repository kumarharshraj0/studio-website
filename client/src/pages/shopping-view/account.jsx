import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Address from "@/components/shopping-view/address";
import ShoppingOrders from "@/components/shopping-view/orders";
import AccountHeader from "@/components/shopping-view/account-header";
import AccountProfile from "@/components/shopping-view/account-profile";
import AccountSecurity from "@/components/shopping-view/account-security";
import { useAccount } from "@/hooks/use-account";

function ShoppingAccount() {
  const { user, defaultTab, handleLogout, navigate } = useAccount();

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-24">
      <AccountHeader user={user} />

      <div className="container mx-auto px-4 mt-12 md:mt-16">
        <Tabs defaultValue={defaultTab} className="space-y-8 md:space-y-12">
          <div className="flex justify-center md:justify-start -mx-4 px-4 overflow-x-auto no-scrollbar">
            <TabsList className="bg-white p-1.5 md:p-2 rounded-xl md:rounded-2xl shadow-sm border border-gray-100 flex h-auto gap-1 md:gap-2">
              <TabsTrigger value="profile" className="rounded-lg md:rounded-xl px-4 md:px-8 py-2.5 md:py-3 data-[state=active]:bg-gray-900 data-[state=active]:text-white font-bold text-[10px] md:text-xs uppercase tracking-widest transition-all whitespace-nowrap">Profile</TabsTrigger>
              <TabsTrigger value="orders" className="rounded-lg md:rounded-xl px-4 md:px-8 py-2.5 md:py-3 data-[state=active]:bg-gray-900 data-[state=active]:text-white font-bold text-[10px] md:text-xs uppercase tracking-widest transition-all whitespace-nowrap">Orders</TabsTrigger>
              <TabsTrigger value="address" className="rounded-lg md:rounded-xl px-4 md:px-8 py-2.5 md:py-3 data-[state=active]:bg-gray-900 data-[state=active]:text-white font-bold text-[10px] md:text-xs uppercase tracking-widest transition-all whitespace-nowrap">Logistics</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="profile">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.7fr] gap-6 md:gap-8">
              <AccountProfile user={user} handleLogout={handleLogout} />
              <AccountSecurity navigate={navigate} />
            </div>
          </TabsContent>

          <TabsContent value="orders">
            <div className="bg-white rounded-[2.5rem] md:rounded-[3.5rem] p-6 md:p-14 shadow-[0_30px_70px_rgba(0,0,0,0.03)] border border-gray-50">
              <ShoppingOrders />
            </div>
          </TabsContent>

          <TabsContent value="address">
            <div className="bg-white rounded-[2.5rem] md:rounded-[3.5rem] p-6 md:p-14 shadow-[0_30px_70px_rgba(0,0,0,0.03)] border border-gray-50">
              <Address />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default ShoppingAccount;
