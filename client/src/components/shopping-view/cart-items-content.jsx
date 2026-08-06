import React, { useCallback } from "react";
import { Minus, Plus, X } from "lucide-react";
import { Button } from "../ui/button";
import { useDispatch, useSelector } from "react-redux";
import { 
  deleteCartItem, 
  fetchCartItems, 
  updateCartQuantity, 
  deleteCartItemGuest, 
  updateCartQuantityGuest 
} from "@/store/shop/cart-slice";
import { useToast } from "../ui/use-toast";

const UserCartItemsContent = React.memo(({ cartItem }) => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.shopCart);
  const { productList } = useSelector((state) => state.shopProducts);
  const dispatch = useDispatch();
  const { toast } = useToast();

  const handleUpdateQuantity = useCallback((getCartItem, typeOfAction) => {
    const newQuantity = typeOfAction === "plus" ? getCartItem?.quantity + 1 : getCartItem?.quantity - 1;

    if (typeOfAction === "plus") {
      const product = productList.find(p => p._id === getCartItem?.productId);
      if (product && getCartItem.quantity + 1 > product.totalStock) {
        toast({
          title: `Limit reached: only ${product.totalStock} available`,
          variant: "destructive",
        });
        return;
      }
    }

    if (!isAuthenticated) {
      dispatch(updateCartQuantityGuest({ 
        productId: getCartItem?.productId, 
        quantity: newQuantity, 
        size: getCartItem?.size,
        color: getCartItem?.color 
      }));
      toast({ title: "Quantity updated" });
      return;
    }

    dispatch(
      updateCartQuantity({
        userId: user?.id,
        productId: getCartItem?.productId,
        quantity: newQuantity,
        size: getCartItem?.size,
        color: getCartItem?.color
      })
    ).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchCartItems(user?.id));
        toast({ title: "Quantity updated" });
      }
    });
  }, [productList, dispatch, user?.id, toast, isAuthenticated]);

  const handleCartItemDelete = useCallback((getCartItem) => {
    if (!isAuthenticated) {
      dispatch(deleteCartItemGuest({ 
        productId: getCartItem?.productId, 
        size: getCartItem?.size,
        color: getCartItem?.color
      }));
      toast({ title: "Item removed", variant: "destructive" });
      return;
    }

    dispatch(deleteCartItem({ 
      userId: user?.id, 
      productId: getCartItem?.productId,
      size: getCartItem?.size,
      color: getCartItem?.color 
    }))
      .then((data) => {
        if (data?.payload?.success) {
          dispatch(fetchCartItems(user?.id));
          toast({ title: "Item removed", variant: "destructive" });
        }
      });
  }, [dispatch, user?.id, toast, isAuthenticated]);

  return (
    <div className="group flex items-center gap-6">
      <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-2xl bg-gray-50 border border-gray-100">
        <img
          src={cartItem?.image}
          alt={cartItem?.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      
      <div className="flex-1 space-y-1">
        <div className="flex justify-between items-start">
          <div className="space-y-0.5">
            <h3 className="text-[13px] font-bold text-gray-900 uppercase tracking-tight leading-tight max-w-[140px]">
              {cartItem?.title}
            </h3>
            {cartItem?.size && (
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Size: {cartItem?.size}</p>
            )}
            {cartItem?.color && (
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Color: {cartItem?.color}</p>
            )}
          </div>
          <button 
            onClick={() => handleCartItemDelete(cartItem)}
            className="text-gray-300 hover:text-red-500 transition-colors p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
           ₹{(cartItem?.salePrice > 0 ? cartItem?.salePrice : cartItem?.price).toLocaleString()}
        </p>

        <div className="flex items-center gap-4 pt-2">
          <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-100">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-lg hover:bg-white text-gray-400 hover:text-gray-900"
              disabled={cartItem?.quantity === 1}
              onClick={() => handleUpdateQuantity(cartItem, "minus")}
            >
              <Minus className="w-3 h-3" />
            </Button>
            <span className="w-8 text-center text-[11px] font-bold">{cartItem?.quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-lg hover:bg-white text-gray-400 hover:text-gray-900"
              onClick={() => handleUpdateQuantity(cartItem, "plus")}
            >
              <Plus className="w-3 h-3" />
            </Button>
          </div>
          
          <div className="flex-1 text-right">
            <p className="text-sm font-bold text-gray-900">
               ₹{((cartItem?.salePrice > 0 ? cartItem?.salePrice : cartItem?.price) * cartItem?.quantity).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
});

export default UserCartItemsContent;
