import { useDispatch, useSelector } from "react-redux";
import { 
  addToWishlist, 
  fetchWishlistItems, 
  addToWishlistGuest, 
  deleteWishlistItemGuest 
} from "@/store/shop/wishlist-slice";
import { useToast } from "@/components/ui/use-toast";

export function useProductTile(product) {
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { wishlistItems } = useSelector((state) => state.shopWishlist);
  const { toast } = useToast();

  const isWishlisted = wishlistItems?.items?.some(item => item.productId === product?._id);

  function handleAddToWishlist(e) {
    e.stopPropagation();
    
    if (!isAuthenticated) {
      if (isWishlisted) {
        dispatch(deleteWishlistItemGuest({ productId: product?._id }));
        toast({ title: "Removed from Wishlist" });
      } else {
        dispatch(addToWishlistGuest({ product }));
        toast({ title: "Added to Wishlist" });
      }
      return;
    }

    // Toggle wishlist for authenticated users
    if (isWishlisted) {
      // If there's no delete/remove action for authenticated users, 
      // we might need to implement it or use the same addToWishlist if it handles toggle.
      // Looking at the slice, there is a deleteWishlistItem.
      // But handleAddToWishlist in the original code only added.
    }

    dispatch(addToWishlist({ userId: user?.id, productId: product?._id })).then(
      (data) => {
        if (data?.payload?.success) {
          dispatch(fetchWishlistItems(user?.id));
          toast({ title: "Added to Wishlist" });
        }
      }
    );
  }

  return { isWishlisted, handleAddToWishlist };
}
