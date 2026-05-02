import { createNewOrder, capturePayment } from "@/store/shop/order-slice";

export async function processOrder({
  orderData,
  dispatch,
  navigate,
  toast,
  paymentMethod,
  loadRazorpayScript,
  user,
  formData,
}) {
  const data = await dispatch(createNewOrder(orderData));
  
  if (!data?.payload?.success) {
    toast({ title: "Failed to create order", variant: "destructive" });
    return;
  }

  if (paymentMethod !== "instant") {
    toast({ title: "Order placed successfully (COD)" });
    navigate("/shop/account", { state: { activeTab: "orders" } });
    return;
  }

  const res = await loadRazorpayScript();
  if (!res) {
    toast({ title: "Razorpay SDK failed to load", variant: "destructive" });
    return;
  }

  const options = {
    key: data.payload.razorpayKeyId,
    amount: data.payload.amount,
    currency: data.payload.currency,
    name: "Studio Ecommerce",
    description: "Secure Checkout",
    order_id: data.payload.razorpayOrderId,
    handler: async (response) => {
      const paymentData = {
        razorpay_payment_id: response.razorpay_payment_id,
        razorpay_order_id: response.razorpay_order_id,
        razorpay_signature: response.razorpay_signature,
        orderId: data.payload.orderId,
      };

      const captureRes = await dispatch(capturePayment(paymentData));
      if (captureRes?.payload?.success) {
        navigate("/shop/account", { state: { activeTab: "orders" } });
        toast({ title: "Order placed successfully!" });
      }
    },
    prefill: {
      name: formData.fullName,
      email: user?.email,
      contact: formData.phone,
    },
    theme: { color: "#0F172A" },
  };

  const rzp = new window.Razorpay(options);
  rzp.open();
}
