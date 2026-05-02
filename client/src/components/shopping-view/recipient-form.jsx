import React from "react";
import { Input } from "@/components/ui/input";
import { MapPin } from "lucide-react";

export default function RecipientForm({ formData, setFormData }) {
  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  return (
    <div className="bg-white rounded-[2.5rem] p-10 md:p-14 shadow-[0_30px_80px_rgba(0,0,0,0.03)] border border-white">
      <div className="flex items-center gap-4 mb-12">
        <div className="h-12 w-12 rounded-2xl bg-gray-50 flex items-center justify-center">
          <MapPin className="w-5 h-5 text-gray-900" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 uppercase tracking-tighter">
          Recipient Details
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
        <div className="space-y-2.5">
          <label className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-1">
            Full Name
          </label>
          <Input
            value={formData.fullName}
            onChange={handleChange("fullName")}
            placeholder="e.g. Alexander Pierce"
            className="h-14 rounded-2xl border-gray-100 bg-gray-50/50 px-6 font-semibold focus:ring-gray-900 transition-all"
          />
        </div>
        <div className="space-y-2.5">
          <label className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-1">
            Secure Contact
          </label>
          <Input
            value={formData.phone}
            onChange={handleChange("phone")}
            placeholder="+91 00000 00000"
            className="h-14 rounded-2xl border-gray-100 bg-gray-50/50 px-6 font-semibold focus:ring-gray-900 transition-all"
          />
        </div>
        <div className="md:col-span-2 space-y-2.5">
          <label className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-1">
            Street Address
          </label>
          <Input
            value={formData.address}
            onChange={handleChange("address")}
            placeholder="Grand Avenue, Suite 402"
            className="h-14 rounded-2xl border-gray-100 bg-gray-50/50 px-6 font-semibold focus:ring-gray-900 transition-all"
          />
        </div>
        <div className="space-y-2.5">
          <label className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-1">
            City
          </label>
          <Input
            value={formData.city}
            onChange={handleChange("city")}
            placeholder="Mumbai"
            className="h-14 rounded-2xl border-gray-100 bg-gray-50/50 px-6 font-semibold focus:ring-gray-900 transition-all"
          />
        </div>
        <div className="space-y-2.5">
          <label className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-1">
            Zip / Postal
          </label>
          <Input
            value={formData.pincode}
            onChange={handleChange("pincode")}
            placeholder="400001"
            className="h-14 rounded-2xl border-gray-100 bg-gray-50/50 px-6 font-semibold focus:ring-gray-900 transition-all"
          />
        </div>
      </div>
    </div>
  );
}
