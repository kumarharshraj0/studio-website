import { useDispatch, useSelector } from "react-redux";
import { deleteCartItem, updateCartQuantity } from "@/store/shop/cart-slice";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";

export function useCart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { cartItems } = useSelector((state) => state.shopCart);
  const { user } = useSelector((state) => state.auth);
  const { productList } = useSelector((state) => state.shopProducts);

  const items = cartItems?.items || [];
  
  const totalAmount = items.reduce(
    (sum, item) => sum + (item?.salePrice > 0 ? item.salePrice : item?.price) * item?.quantity,
    0
  );

  const handleUpdateQuantity = (productId, quantity, type) => {
    const product = productList.find(p => p._id === productId);
    const stock = product?.totalStock || 0;

    if (type === "plus" && quantity + 1 > stock) {
      return toast({ title: `Only ${stock} items available`, variant: "destructive" });
    }

    dispatch(updateCartQuantity({ 
      userId: user?.id, 
      productId, 
      quantity: type === "plus" ? quantity + 1 : quantity - 1 
    })).then(data => {
      if (data?.payload?.success) toast({ title: "Cart updated" });
    });
  };

  const handleDeleteItem = (productId) => {
    dispatch(deleteCartItem({ userId: user?.id, productId })).then(data => {
      if (data?.payload?.success) toast({ title: "Item removed from cart" });
    });
  };

  return {
    items,
    totalAmount,
    handleUpdateQuantity,
    handleDeleteItem,
    navigate,
  };
}
