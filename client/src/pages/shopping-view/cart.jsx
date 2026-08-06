import SEO from "../../components/seo";
import { useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import UserCartItemsContent from "@/components/shopping-view/cart-items-content";

function ShoppingCart() {
  const { cartItems } = useSelector((state) => state.shopCart);
  const navigate = useNavigate();

  const totalCartAmount =
    (cartItems?.items && cartItems?.items.length > 0)
      ? cartItems.items.reduce(
          (sum, item) => sum + (item?.salePrice > 0 ? item?.salePrice : item?.price) * item?.quantity,
          0
        )
      : 0;

  return (
    <div className="flex flex-col min-h-screen bg-[#F9FAFB]">
      <SEO title="Your Cart" description="View items in your shopping cart." keywords="cart, shopping cart" />
      <div className="relative h-[45vh] w-full overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop"
          className="h-full w-full object-cover grayscale-[0.2]"
          alt="Cart Banner"
        />
        <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px] flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-outfit font-bold text-white uppercase tracking-tighter">Your Bag.</h1>
        </div>
      </div>

      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 mt-[-80px] px-4 pb-20 relative z-10">
        <div className="space-y-6">
          <div className="bg-white rounded-[3rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-gray-50/50">
            <div className="flex items-center gap-3 mb-10 text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em]">
              <ShoppingBag className="w-4 h-4" /> Selected Assets ({cartItems?.items?.length || 0})
            </div>
            <div className="space-y-8">
              {cartItems?.items?.length > 0 ? (
                cartItems.items.map((item) => (
                  <UserCartItemsContent 
                    key={item.productId}
                    cartItem={item} 
                  />
                ))
              ) : (
                <div className="py-20 text-center">
                  <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Your bag is currently empty</p>
                  <Button onClick={() => navigate('/listing')} variant="link" className="mt-4 text-gray-900 font-bold uppercase text-[10px] tracking-widest">Start Exploring</Button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="lg:sticky lg:top-28 h-fit">
          <Card className="rounded-[3rem] border-none shadow-[0_30px_70px_rgba(0,0,0,0.08)] overflow-hidden">
            <CardContent className="p-10 space-y-8">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Acquisition Summary</p>
                <h2 className="text-3xl font-outfit font-bold text-gray-900">Total Value</h2>
              </div>
              <Separator className="bg-gray-50" />
              <div className="flex justify-between items-end">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Subtotal</span>
                <span className="text-4xl font-outfit font-bold text-gray-900 leading-none">₹{totalCartAmount.toLocaleString()}</span>
              </div>
              <Button onClick={() => navigate("/checkout")} className="w-full h-16 rounded-2xl bg-[#0F172A] hover:bg-black text-white font-bold uppercase text-[10px] tracking-[0.2em] flex items-center justify-center gap-3 shadow-xl shadow-gray-200">
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </Button>
              <p className="text-center text-[9px] font-medium text-gray-400 uppercase tracking-widest">Secure encrypted transaction enabled</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default ShoppingCart;
