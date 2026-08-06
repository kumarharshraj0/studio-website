import SEO from "../../components/seo";
import React from "react";
import CheckoutHeader from "@/components/shopping-view/checkout-header";
import RecipientForm from "@/components/shopping-view/recipient-form";
import PaymentMethodSelector from "@/components/shopping-view/payment-method-selector";
import OrderSummary from "@/components/shopping-view/order-summary";
import ArrivalBox from "@/components/shopping-view/arrival-box";
import { useCheckout } from "@/hooks/use-checkout";

function ShoppingCheckout() {
  const {
    cartItems,
    totalCartAmount,
    shippingCost,
    grandTotal,
    paymentMethod,
    setPaymentMethod,
    formData,
    setFormData,
    handleFinalizeOrder,
    isLoading,
  } = useCheckout();

  return (
    <div className="min-h-screen bg-[#F9FAFB] pt-24 pb-20">
      <SEO title="Checkout" description="Securely checkout your Modish Wear cart." keywords="checkout, payment, secure" />
      <div className="container mx-auto px-6 lg:px-20">
        <CheckoutHeader />

        <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-16">
          <div className="space-y-12">
            <RecipientForm formData={formData} setFormData={setFormData} />
            <PaymentMethodSelector
              paymentMethod={paymentMethod}
              setPaymentMethod={setPaymentMethod}
            />
          </div>

          <div className="space-y-8">
            <OrderSummary
              cartItems={cartItems}
              totalCartAmount={totalCartAmount}
              shippingCost={shippingCost}
              grandTotal={grandTotal}
              handleFinalizeOrder={handleFinalizeOrder}
              isLoading={isLoading}
            />
            <ArrivalBox />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShoppingCheckout;
