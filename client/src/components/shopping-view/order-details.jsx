import { useSelector } from "react-redux";
import { Badge } from "@/components/ui/badge";
import { DialogContent } from "@/components/ui/dialog";
import { Clock, MapPin, ShieldCheck, ArrowLeft, FileText } from "lucide-react";

function OrderProgress({ status }) {
  const steps = ["AUTHORIZED", "PROCESSING", "IN TRANSIT", "FULFILLMENT"];
  const currentStep = steps.indexOf(status?.toUpperCase()) !== -1 ? steps.indexOf(status?.toUpperCase()) : 1;

  return (
    <div className="flex justify-between items-center mt-8">
      {steps.map((step, index) => (
        <div key={step} className="flex flex-col items-center gap-2 flex-1">
          <div className={`h-1 w-full rounded-full ${index <= currentStep ? "bg-gray-900" : "bg-gray-100"}`} />
          <span className={`text-[8px] font-bold tracking-widest ${index <= currentStep ? "text-gray-900" : "text-gray-300"}`}>{step}</span>
        </div>
      ))}
    </div>
  );
}

function ShoppingOrderDetailsView({ orderDetails }) {
  const { user } = useSelector((state) => state.auth);

  return (
    <DialogContent className="sm:max-w-[95vw] lg:max-w-[1100px] rounded-[3.5rem] p-0 bg-[#F9FAFB] border-none shadow-2xl overflow-hidden max-h-[95vh] overflow-y-auto no-scrollbar">
      <div className="p-8 md:p-12 space-y-8">
        <div className="flex justify-between items-center mb-4">
          <button className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] hover:text-gray-900 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Acquisitions
          </button>
          <span className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.3em]">Order Details // OID-{orderDetails?._id.slice(-6).toUpperCase()}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6">
          <div className="bg-white rounded-[3rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-gray-50/50">
            <div className="flex justify-between items-start">
              <div className="space-y-6">
                <Badge className="bg-yellow-50 text-yellow-600 border-yellow-100 px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] shadow-none flex items-center gap-2 w-fit">
                  <Clock className="w-3 h-3" /> Processing Order
                </Badge>
                <h2 className="text-3xl font-outfit font-bold text-gray-900 uppercase tracking-tighter">Order Execution</h2>
                <div className="flex gap-6 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">
                  <span className="flex items-center gap-2"><Clock className="w-3 h-3" /> {new Date(orderDetails?.orderDate).toLocaleDateString()}</span>
                  <span className="flex items-center gap-2"><Clock className="w-3 h-3" /> 03:42 PM</span>
                </div>
              </div>
              <div className="bg-gray-50/50 p-6 rounded-[2rem] text-center border border-gray-50 min-w-[150px]">
                <p className="text-[8px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-2">Final Asset Value</p>
                <p className="text-3xl font-outfit font-bold text-gray-900">₹{orderDetails?.totalAmount.toLocaleString()}</p>
              </div>
            </div>
            <OrderProgress status={orderDetails?.orderStatus} />
          </div>

          <div className="bg-white rounded-[3rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-gray-50/50">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center"><MapPin className="w-5 h-5 text-gray-400" /></div>
              <h3 className="text-lg font-outfit font-bold text-gray-900 uppercase tracking-tight">Logistics Hub</h3>
            </div>
            <div className="space-y-4 text-xs font-medium text-gray-500">
              <p className="text-sm font-bold text-gray-900 uppercase">{user?.userName}</p>
              <p className="uppercase text-blue-500 font-bold tracking-widest">{orderDetails?.addressInfo?.city}</p>
              <p>{orderDetails?.addressInfo?.address}</p>
              <p>{orderDetails?.addressInfo?.city}, {orderDetails?.addressInfo?.pincode}</p>
              <div className="pt-4 border-t border-gray-50 flex items-center gap-2 text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em]"><ShieldCheck className="w-3.5 h-3.5" /> Encrypted Contact: {orderDetails?.addressInfo?.phone}</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6">
          <div className="bg-white rounded-[3rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-gray-50/50">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-[0.2em] mb-10">Acquired Assets</h3>
            <div className="space-y-8">
              {orderDetails?.cartItems?.map((item) => (
                <div key={item.productId} className="flex items-center justify-between">
                  <div className="flex gap-6 items-center">
                    <div className="w-24 h-24 bg-gray-50 rounded-[1.5rem] overflow-hidden border border-gray-100"><img src={item.image} alt={item.title} className="w-full h-full object-cover" /></div>
                    <div className="space-y-2">
                      <h4 className="font-outfit font-bold text-gray-900 uppercase tracking-tight">{item.title}</h4>
                      <div className="flex gap-3 pt-2">
                        <span className="bg-gray-50 px-3 py-1 rounded-lg text-[9px] font-bold text-gray-500 uppercase tracking-widest border border-gray-100">Unit: ₹{item.price}</span>
                        <span className="bg-gray-50 px-3 py-1 rounded-lg text-[9px] font-bold text-gray-500 uppercase tracking-widest border border-gray-100">Qty: {item.quantity}</span>
                        {item.size && (
                          <span className="bg-gray-50 px-3 py-1 rounded-lg text-[9px] font-bold text-gray-500 uppercase tracking-widest border border-gray-100">Size: {item.size}</span>
                        )}
                        {item.color && (
                          <span className="bg-gray-50 px-3 py-1 rounded-lg text-[9px] font-bold text-gray-500 uppercase tracking-widest border border-gray-100">Color: {item.color}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <span className="text-xl font-outfit font-bold text-gray-900">₹{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0F172A] rounded-[3rem] p-10 shadow-[0_30px_70px_rgba(0,0,0,0.2)] text-white">
            <div className="text-center space-y-1 mb-10">
              <p className="text-[8px] font-bold text-gray-500 uppercase tracking-[0.3em]">Financial Ledger</p>
              <h3 className="text-xl font-outfit font-bold uppercase tracking-tight">Secure Payment</h3>
            </div>
            <div className="space-y-3 mb-10">
              <div className="bg-white/5 p-5 rounded-2xl flex justify-between items-center border border-white/5"><span className="text-[9px] font-bold text-gray-500 uppercase tracking-[0.2em]">Method</span><span className="text-[10px] font-bold tracking-widest uppercase">{orderDetails?.paymentMethod || 'RAZORPAY'}</span></div>
              <div className="bg-white/5 p-5 rounded-2xl flex justify-between items-center border border-white/5"><span className="text-[9px] font-bold text-gray-500 uppercase tracking-[0.2em]">Ledger Status</span><Badge className="bg-orange-500 text-white border-none px-3 py-1 rounded-full text-[8px] font-bold tracking-widest uppercase">{orderDetails?.paymentStatus || 'PENDING'}</Badge></div>
            </div>
            <button className="w-full h-14 rounded-2xl border border-white/10 flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 hover:bg-white/5 transition-all"><FileText className="w-4 h-4" /> View Invoice Receipt</button>
          </div>
        </div>
      </div>
    </DialogContent>
  );
}

export default ShoppingOrderDetailsView;
