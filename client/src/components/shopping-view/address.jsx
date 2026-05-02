import { useEffect, useState } from "react";
import CommonForm from "@/components/common/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { addressFormControls } from "@/config";
import { useDispatch, useSelector } from "react-redux";
import {
  addNewAddress,
  deleteAddress,
  editaAddress,
  fetchAllAddresses,
} from "@/store/shop/address-slice";
import { useToast } from "@/components/ui/use-toast";
import { MapPin, Phone, Trash2, Edit2, Plus, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

const initialState = {
  address: "",
  city: "",
  pincode: "",
  phone: "",
  notes: "",
};

function Address({ setCurrentSelectedAddress, selectedId }) {
  const [formData, setFormData] = useState(initialState);
  const [currentEditedId, setCurrentEditedId] = useState(null);
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { addressList } = useSelector((state) => state.shopAddress);
  const { toast } = useToast();

  useEffect(() => {
    dispatch(fetchAllAddresses(user?.id));
  }, [dispatch]);

  function handleManageAddress(event) {
    event.preventDefault();
    if (addressList.length >= 3 && currentEditedId === null) {
      toast({ title: "Maximum 3 addresses allowed", variant: "destructive" });
      return;
    }

    const action = currentEditedId !== null 
      ? editaAddress({ userId: user?.id, addressId: currentEditedId, formData })
      : addNewAddress({ ...formData, userId: user?.id });

    dispatch(action).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchAllAddresses(user?.id));
        setCurrentEditedId(null);
        setFormData(initialState);
        toast({ title: currentEditedId ? "Address updated" : "Address added" });
      }
    });
  }

  function handleDeleteAddress(addressId) {
    dispatch(deleteAddress({ userId: user?.id, addressId })).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchAllAddresses(user?.id));
        toast({ title: "Address deleted", variant: "destructive" });
      }
    });
  }

  function handleEditAddress(address) {
    setCurrentEditedId(address?._id);
    setFormData({
      address: address?.address,
      city: address?.city,
      phone: address?.phone,
      pincode: address?.pincode,
      notes: address?.notes,
    });
  }

  function isFormValid() {
    return Object.values(formData).every(val => val.trim() !== "");
  }

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {addressList && addressList.length > 0 ? (
          addressList.map((address) => (
            <div 
              key={address._id}
              onClick={setCurrentSelectedAddress ? () => setCurrentSelectedAddress(address) : null}
              className={`group relative p-8 rounded-[2.5rem] transition-all duration-500 cursor-pointer border ${
                selectedId === address?._id 
                  ? "bg-gray-900 border-gray-900 shadow-2xl scale-[1.02]" 
                  : "bg-white border-gray-100 hover:border-gray-300 shadow-[0_15px_40px_rgba(0,0,0,0.02)]"
              }`}
            >
              <div className="flex justify-between items-start mb-6">
                <div className={`h-12 w-12 rounded-2xl flex items-center justify-center transition-colors ${
                   selectedId === address?._id ? "bg-white/10" : "bg-gray-50"
                }`}>
                  <Home className={`w-5 h-5 ${selectedId === address?._id ? "text-white" : "text-gray-900"}`} />
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="icon" variant="ghost" onClick={(e) => { e.stopPropagation(); handleEditAddress(address); }} className="h-9 w-9 rounded-xl bg-white/10 text-white hover:bg-white/20">
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button size="icon" variant="ghost" onClick={(e) => { e.stopPropagation(); handleDeleteAddress(address._id); }} className="h-9 w-9 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500/20">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className={`text-lg font-outfit font-bold uppercase tracking-tight ${selectedId === address?._id ? "text-white" : "text-gray-900"}`}>
                  {address.city}
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    <MapPin className="w-3 h-3" /> {address.address}
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    <Phone className="w-3 h-3" /> {address.phone}
                  </div>
                </div>
                {address.notes && (
                   <p className={`text-xs italic ${selectedId === address?._id ? "text-gray-400" : "text-gray-500"}`}>
                     "{address.notes}"
                   </p>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center bg-gray-50/50 rounded-[3rem] border-2 border-dashed border-gray-100">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">No logistics metadata found</p>
          </div>
        )}
      </div>

      <Card className="rounded-[3rem] border-none shadow-[0_30px_70px_rgba(0,0,0,0.06)] overflow-hidden">
        <CardHeader className="bg-gray-50/50 p-10 border-b border-gray-100">
          <div className="space-y-1">
             <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em]">Vault Access</p>
             <CardTitle className="text-2xl font-outfit font-bold text-gray-900 uppercase">
               {currentEditedId !== null ? "Modify Logistics" : "New Address Protocol"}
             </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-10">
          <CommonForm
            formControls={addressFormControls}
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleManageAddress}
            buttonText={currentEditedId !== null ? "Update Protocol" : "Authorize Address"}
            isButtonDisabled={!isFormValid()}
          />
        </CardContent>
      </Card>
    </div>
  );
}

export default Address;
