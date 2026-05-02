import React from "react";
import { CreditCard, Box } from "lucide-react";

export default function PaymentMethodSelector({ paymentMethod, setPaymentMethod }) {
  return (
    <div className="bg-white rounded-[2.5rem] p-10 md:p-14 shadow-[0_30px_80px_rgba(0,0,0,0.03)] border border-white">
      <div className="flex items-center gap-4 mb-12">
        <div className="h-12 w-12 rounded-2xl bg-gray-50 flex items-center justify-center">
          <CreditCard className="w-5 h-5 text-gray-900" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 uppercase tracking-tighter">
          Payment Method
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          onClick={() => setPaymentMethod("instant")}
          className={`flex items-center gap-5 p-6 rounded-[2rem] border-2 cursor-pointer transition-all duration-300 ${
            paymentMethod === "instant"
              ? "border-gray-900 bg-gray-50/50 shadow-lg"
              : "border-gray-50 bg-white hover:border-gray-200"
          }`}
        >
          <div className="h-12 w-12 rounded-xl bg-gray-900 flex items-center justify-center text-white">
            <CreditCard className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-gray-900">Instant Pay</h4>
            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">
              UPI • Card • Netbanking
            </p>
          </div>
        </div>

        <div
          onClick={() => setPaymentMethod("cod")}
          className={`flex items-center gap-5 p-6 rounded-[2rem] border-2 cursor-pointer transition-all duration-300 ${
            paymentMethod === "cod"
              ? "border-gray-900 bg-gray-50/50 shadow-lg"
              : "border-gray-50 bg-white hover:border-gray-200"
          }`}
        >
          <div className="h-12 w-12 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400">
            <Box className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-gray-900">Payment on Delivery</h4>
            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">
              Cash • QR Scan
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
