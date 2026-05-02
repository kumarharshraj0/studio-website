import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash, Edit } from "lucide-react";
import CommonForm from "@/components/common/form";
import { addressFormControls } from "@/config";

export function AddressCard({ addressInfo, onEdit, onDelete, onSelect, isSelected }) {
  return (
    <Card 
      onClick={() => onSelect?.(addressInfo)}
      className={`cursor-pointer rounded-2xl transition-all border ${isSelected ? 'border-gray-900 ring-2 ring-gray-900/10' : 'border-gray-100'}`}
    >
      <CardContent className="p-6 grid gap-2">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <p className="font-bold text-gray-900 uppercase text-xs tracking-widest">{addressInfo?.city}</p>
            <p className="text-sm text-gray-600 leading-relaxed">{addressInfo?.address}</p>
            <p className="text-xs text-gray-400 font-medium">Pin: {addressInfo?.pincode}</p>
            <p className="text-xs text-gray-400 font-medium">Mob: {addressInfo?.phone}</p>
          </div>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); onEdit(addressInfo); }} className="h-8 w-8 rounded-full"><Edit className="w-3 h-3" /></Button>
            <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); onDelete(addressInfo); }} className="h-8 w-8 rounded-full hover:text-red-500 hover:bg-red-50"><Trash className="w-3 h-3" /></Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function AddressForm({ formData, setFormData, onSubmit, isBtnDisabled, isEditMode }) {
  return (
    <Card className="rounded-2xl border-none shadow-[0_10px_40px_rgba(0,0,0,0.03)] p-6">
      <CardHeader className="p-0 mb-6">
        <CardTitle className="text-xl font-serif font-bold text-gray-900 uppercase tracking-tight">
          {isEditMode ? "Update Address" : "Add New Address"}
        </CardTitle>
      </CardHeader>
      <CommonForm
        formControls={addressFormControls}
        formData={formData}
        setFormData={setFormData}
        onSubmit={onSubmit}
        buttonText={isEditMode ? "Update" : "Add"}
        isBtnDisabled={isBtnDisabled}
      />
    </Card>
  );
}
