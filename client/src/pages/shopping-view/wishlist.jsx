import SEO from "../../components/seo";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { 
  fetchWishlistItems, 
  deleteWishlistItem, 
  deleteWishlistItemGuest 
} from "@/store/shop/wishlist-slice";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Trash2, Heart } from "lucide-react";
import { addToCart, fetchCartItems, addToCartGuest } from "@/store/shop/cart-slice";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";

function WishlistPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { wishlistItems, isLoading } = useSelector((state) => state.shopWishlist);
  const { toast } = useToast();

  useEffect(() => {
    if (user?.id && isAuthenticated) {
      dispatch(fetchWishlistItems(user.id));
    }
  }, [dispatch, user, isAuthenticated]);

  function handleDeleteItem(productId) {
    if (!isAuthenticated) {
      dispatch(deleteWishlistItemGuest({ productId }));
      toast({ title: "Removed from wishlist" });
      return;
    }

    dispatch(deleteWishlistItem({ userId: user?.id, productId })).then((data) => {
      if (data?.payload?.success) {
        toast({ title: "Removed from wishlist" });
      }
    });
  }

  function handleAddToCart(item) {
    if (!isAuthenticated) {
      dispatch(addToCartGuest({ product: item, quantity: 1 }));
      toast({ title: "Added to cart" });
      return;
    }

    dispatch(
      addToCart({
        userId: user?.id,
        productId: item.productId,
        quantity: 1,
      })
    ).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchCartItems(user?.id));
        toast({ title: "Added to cart" });
      }
    });
  }

  if (isLoading) return <div className="flex justify-center items-center h-screen">Loading...</div>;

  return (
    <div className="bg-[#F9FAFB] min-h-screen py-12 md:py-20">
      <SEO title="Wishlist" description="Your saved favorite items at Modish Wear." keywords="wishlist, favorite, saved items" />
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <h1 className="text-3xl md:text-4xl font-outfit font-bold text-gray-900 mb-2 tracking-tight uppercase">
              My Wishlist
            </h1>
            <p className="text-gray-400 text-lg font-outfit italic">
              Items you have curated
            </p>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            <span>{wishlistItems?.items?.length || 0} Saved Items</span>
          </div>
        </div>

        {wishlistItems?.items?.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {wishlistItems.items.map((item) => (
              <div 
                key={item.productId}
                className="bg-white rounded-[2.5rem] overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-100 group transition-all duration-500 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)]"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-gray-50">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <Button
                    onClick={() => handleDeleteItem(item.productId)}
                    variant="ghost"
                    size="icon"
                    className="absolute top-6 right-6 w-12 h-12 rounded-2xl bg-white/80 backdrop-blur-md text-gray-400 hover:text-red-500 hover:bg-white shadow-sm transition-all"
                  >
                    <Trash2 className="w-5 h-5" />
                  </Button>
                </div>

                <div className="p-8">
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-gray-900 uppercase tracking-tight line-clamp-1 mb-1">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-3">
                      <span className={`text-sm font-bold ${item.salePrice > 0 ? "text-gray-400 line-through" : "text-gray-900"}`}>
                        ₹{item.price}
                      </span>
                      {item.salePrice > 0 && (
                        <span className="text-sm font-bold text-gray-900">
                          ₹{item.salePrice}
                        </span>
                      )}
                    </div>
                  </div>

                  <Button
                    onClick={() => handleAddToCart(item)}
                    className="w-full py-6 rounded-2xl bg-gray-900 hover:bg-black text-white font-bold text-xs uppercase tracking-widest flex items-center gap-3 transition-all active:scale-95 shadow-xl shadow-gray-100"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Move to Cart
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-32 text-center bg-white rounded-[3rem] border border-dashed border-gray-200">
            <Heart className="w-20 h-20 text-gray-100 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-900 uppercase tracking-tight">Your wishlist is empty</h2>
            <p className="text-gray-400 mt-2 mb-8">Save items you love to find them easily here.</p>
            <Button 
              onClick={() => navigate("/listing")}
              className="px-10 py-6 rounded-2xl bg-gray-900 hover:bg-black font-bold uppercase tracking-widest text-xs"
            >
              Start Exploring
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export default WishlistPage;
