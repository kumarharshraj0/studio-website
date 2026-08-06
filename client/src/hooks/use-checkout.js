import { useDispatch, useSelector } from "react-redux";
import { useState, useCallback, useMemo } from "react";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";
import { useRazorpay } from "@/hooks/use-razorpay";
import { processOrder } from "@/services/order-service";

const initialAddressFormData = {
  fullName: "",
  address: "",
  city: "",
  phone: "",
  pincode: "",
};

export function useCheckout() {
  const { cartItems } = useSelector((state) => state.shopCart);
  const { user } = useSelector((state) => state.auth);
  const { isLoading } = useSelector((state) => state.shopOrder);
  const [paymentMethod, setPaymentMethod] = useState("instant");
  const [formData, setFormData] = useState(initialAddressFormData);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { loadRazorpayScript } = useRazorpay();

  const totalCartAmount = useMemo(() => {
    return cartItems?.items?.reduce(
      (sum, item) => sum + (item?.salePrice > 0 ? item?.salePrice : item?.price) * item?.quantity,
      0
    ) || 0;
  }, [cartItems]);

  const shippingCost = 500;
  const grandTotal = useMemo(() => totalCartAmount + shippingCost, [totalCartAmount, shippingCost]);

  const handleFinalizeOrder = useCallback(async () => {
    if (!cartItems?.items?.length) {
      toast({ title: "Your cart is empty", variant: "destructive" });
      return;
    }

    if (Object.values(formData).some((x) => x === "")) {
      toast({ title: "Please fill all recipient details", variant: "destructive" });
      return;
    }

    const orderData = {
      userId: user?.id,
      cartId: cartItems?._id,
      cartItems: cartItems.items.map((item) => ({
        productId: item?.productId,
        title: item?.title,
        image: item?.image,
        price: item?.salePrice > 0 ? item?.salePrice : item?.price,
        quantity: item?.quantity,
        size: item?.size,
        color: item?.color,
      })),
      addressInfo: { ...formData },
      orderStatus: "pending",
      paymentMethod: paymentMethod === "instant" ? "razorpay" : "cod",
      paymentStatus: "pending",
      totalAmount: grandTotal,
      orderDate: new Date(),
      orderUpdateDate: new Date(),
    };

    await processOrder({
      orderData, dispatch, navigate, toast, paymentMethod,
      loadRazorpayScript, user, formData
    });
  }, [cartItems, formData, user, paymentMethod, grandTotal, dispatch, navigate, toast, loadRazorpayScript]);

  return {
    cartItems, totalCartAmount, shippingCost, grandTotal,
    paymentMethod, setPaymentMethod, formData, setFormData,
    handleFinalizeOrder, isLoading,
  };
}

