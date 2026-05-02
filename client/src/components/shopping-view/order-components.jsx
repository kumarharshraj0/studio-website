import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, ChevronRight } from "lucide-react";

export function OrderStatusBadge({ status }) {
  const statusStyles = {
    confirmed: "bg-green-50 text-green-600 border-green-100",
    rejected: "bg-red-50 text-red-600 border-red-100",
    pending: "bg-yellow-50 text-yellow-600 border-yellow-100",
    inShipping: "bg-blue-50 text-blue-600 border-blue-100",
    delivered: "bg-gray-50 text-gray-900 border-gray-100",
  };

  return (
    <Badge className={`px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] border shadow-none flex items-center gap-2 ${statusStyles[status] || "bg-gray-50 text-gray-500 border-gray-100"}`}>
      <Clock className="w-3 h-3" />
      {status === 'pending' ? 'Created' : status}
    </Badge>
  );
}

export function OrderCard({ order, onFetchDetails }) {
  return (
    <div className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-[0_15px_50px_rgba(0,0,0,0.03)] border border-gray-50/50 mb-6 transition-all hover:shadow-[0_20px_60px_rgba(0,0,0,0.06)] group">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        <div className="flex items-center gap-6">
          <OrderStatusBadge status={order?.orderStatus} />
          <span className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.3em]">Ref ID: {order?._id.slice(-10).toUpperCase()}</span>
        </div>
        <button className="text-[10px] font-bold text-red-400 hover:text-red-600 uppercase tracking-[0.2em] transition-colors">Cancel Order</button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-end">
        <div className="space-y-2">
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em]">Order Date</p>
          <p className="text-sm md:text-base font-bold text-gray-900">{new Date(order?.orderDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        </div>
        <div className="space-y-2">
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em]">Total Amount</p>
          <p className="text-xl md:text-2xl font-serif font-bold text-gray-900">₹{order?.totalAmount.toLocaleString()}</p>
        </div>
        <div className="space-y-2">
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em]">Items</p>
          <p className="text-sm md:text-base font-bold text-gray-900">{order?.cartItems?.length} Assets</p>
        </div>
        <div className="flex flex-col gap-3">
          <Button 
            onClick={() => onFetchDetails(order?._id)} 
            variant="outline" 
            className="h-12 rounded-2xl bg-gray-50/50 border-none font-bold uppercase text-[9px] tracking-[0.2em] text-gray-500 hover:bg-gray-100"
          >
            View Details
          </Button>
          <Button className="h-12 rounded-2xl bg-[#0F172A] hover:bg-black text-white font-bold uppercase text-[9px] tracking-[0.2em] flex items-center justify-center gap-2 shadow-lg shadow-gray-200">
            Track Order <ChevronRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
