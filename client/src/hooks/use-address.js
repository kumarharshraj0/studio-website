import { useState, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useToast } from "@/components/ui/use-toast";
import { 
  addNewAddress, 
  deleteAddress, 
  editaAddress, 
  fetchAllAddresses 
} from "@/store/shop/address-slice";

const initialAddressFormData = {
  address: "",
  city: "",
  phone: "",
  pincode: "",
  notes: "",
};

export function useAddress() {
  const [formData, setFormData] = useState(initialAddressFormData);
  const [currentEditedId, setCurrentEditedId] = useState(null);
  
  const dispatch = useDispatch();
  const { toast } = useToast();
  const { user } = useSelector((state) => state.auth);
  const { addressList } = useSelector((state) => state.shopAddress);

  const handleManageAddress = useCallback((event) => {
    event.preventDefault();
    if (addressList.length >= 3 && currentEditedId === null) {
      return toast({ title: "You can only add max 3 addresses", variant: "destructive" });
    }

    const action = currentEditedId !== null
      ? editaAddress({ userId: user?.id, addressId: currentEditedId, formData })
      : addNewAddress({ ...formData, userId: user?.id });

    dispatch(action).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchAllAddresses(user?.id));
        setCurrentEditedId(null);
        setFormData(initialAddressFormData);
        toast({ title: `Address ${currentEditedId ? "updated" : "added"} successfully` });
      }
    });
  }, [addressList.length, currentEditedId, formData, user?.id, dispatch, toast]);

  const handleDeleteAddress = useCallback((getCurrentAddress) => {
    dispatch(deleteAddress({ userId: user?.id, addressId: getCurrentAddress._id })).then((data) => {
      if (data?.payload?.success) dispatch(fetchAllAddresses(user?.id));
    });
  }, [user?.id, dispatch]);

  const isFormValid = useCallback(() => {
    return Object.keys(formData).every((key) => formData[key].trim() !== "");
  }, [formData]);

  useEffect(() => {
    if (user?.id) dispatch(fetchAllAddresses(user?.id));
  }, [dispatch, user?.id]);

  return {
    formData, setFormData,
    currentEditedId, setCurrentEditedId,
    addressList,
    handleManageAddress,
    handleDeleteAddress,
    isFormValid,
    initialAddressFormData
  };
}

