import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllOrdersByUserId, getOrderDetails, resetOrderDetails } from "@/store/shop/order-slice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Box, Clock, ChevronRight, XCircle } from "lucide-react";
import ShoppingOrderDetailsView from "./order-details";

function ShoppingOrders() {
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { orderList, orderDetails } = useSelector((state) => state.shopOrder);

  useEffect(() => {
    dispatch(getAllOrdersByUserId(user?.id));
  }, [dispatch, user]);

  useEffect(() => {
    if (orderDetails !== null) setOpenDetailsDialog(true);
  }, [orderDetails]);

  function handleFetchOrderDetails(getId) {
    dispatch(getOrderDetails(getId));
  }

  const inProgressCount = orderList?.filter(o => o.orderStatus !== 'delivered' && o.orderStatus !== 'rejected' && o.orderStatus !== 'cancelled').length || 0;

  return (
    <div className="space-y-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em]">
            <Box className="w-3.5 h-3.5" /> Order History
          </div>
          <h1 className="text-4xl md:text-5xl font-outfit font-bold text-gray-900 uppercase tracking-tighter">My Orders</h1>
          <p className="text-gray-500 font-medium">Track and manage all your orders</p>
        </div>

        <div className="flex bg-white rounded-[2rem] p-2 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-50/50">
          <div className="px-8 py-4 border-r border-gray-50">
            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-1">Total Orders</p>
            <p className="text-3xl font-outfit font-bold text-gray-900 leading-none">{orderList?.length || 0}</p>
          </div>
          <div className="px-8 py-4">
            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-1 text-blue-500">In Progress</p>
            <p className="text-3xl font-outfit font-bold text-gray-900 leading-none">{inProgressCount}</p>
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="grid gap-6">
        {orderList && orderList.length > 0 ? (
          orderList.map((order) => (
            <div key={order?._id} className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-[0_15px_50px_rgba(0,0,0,0.03)] border border-gray-50/50 transition-all hover:shadow-[0_20px_60px_rgba(0,0,0,0.06)] group">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
                <div className="flex items-center gap-6">
                  <Badge className={`px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] border shadow-none flex items-center gap-2 ${
                    order?.orderStatus === 'confirmed' ? 'bg-green-50 text-green-600 border-green-100' : 
                    order?.orderStatus === 'cancelled' ? 'bg-red-50 text-red-600 border-red-100' : 
                    'bg-yellow-50 text-yellow-600 border-yellow-100'
                  }`}>
                    <Clock className="w-3 h-3" /> {order?.orderStatus === 'pending' ? 'Created' : order?.orderStatus}
                  </Badge>
                  <span className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.3em]">Ref ID: {order?._id.slice(-10).toUpperCase()}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-end">
                <div className="space-y-2">
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em]">Order Date</p>
                  <p className="text-sm md:text-base font-bold text-gray-900">{new Date(order?.orderDate).toLocaleDateString()}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em]">Total Amount</p>
                  <p className="text-xl md:text-2xl font-serif font-bold text-gray-900">₹{order?.totalAmount}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em]">Items</p>
                  <p className="text-sm md:text-base font-bold text-gray-900">{order?.cartItems?.length} Assets</p>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex gap-2">
                    <Button onClick={() => handleFetchOrderDetails(order?._id)} variant="outline" className="flex-1 h-12 rounded-2xl bg-gray-50/50 border-none font-bold uppercase text-[9px] tracking-[0.2em] text-gray-500 hover:bg-gray-100">View Details</Button>
                    {['pending', 'confirmed', 'processing'].includes(order?.orderStatus) && (
                      <Button variant="ghost" className="h-12 w-12 rounded-2xl bg-red-50 text-red-500 hover:bg-red-100 flex items-center justify-center p-0" title="Cancel Order">
                        <XCircle className="w-5 h-5" />
                      </Button>
                    )}
                  </div>
                  <Button className="h-12 rounded-2xl bg-[#0F172A] hover:bg-black text-white font-bold uppercase text-[9px] tracking-[0.2em] flex items-center justify-center gap-2">Track Order <ChevronRight className="w-3.5 h-3.5" /></Button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="py-20 text-center bg-white rounded-[3rem] border border-dashed border-gray-200">
            <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">No orders found yet</p>
          </div>
        )}
      </div>

      <Dialog open={openDetailsDialog} onOpenChange={() => { setOpenDetailsDialog(false); dispatch(resetOrderDetails()); }}>
        <ShoppingOrderDetailsView orderDetails={orderDetails} />
      </Dialog>
    </div>
  );
}

export default ShoppingOrders;
