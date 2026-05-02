import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { fetchProductDetails } from "@/store/shop/products-slice";
import { getSearchResults, resetSearchResults } from "@/store/shop/search-slice";

export function useSearch() {
  const [keyword, setKeyword] = useState("");
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  
  const dispatch = useDispatch();
  const { toast } = useToast();
  
  const { searchResults, isLoading } = useSelector((state) => state.shopSearch);
  const { productDetails } = useSelector((state) => state.shopProducts);
  const { user } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.shopCart);

  useEffect(() => {
    if (keyword && keyword.trim().length > 3) {
      const timeoutId = setTimeout(() => {
        setSearchParams(new URLSearchParams(`?keyword=${keyword}`));
        dispatch(getSearchResults(keyword));
      }, 1000);
      return () => clearTimeout(timeoutId);
    } else {
      setSearchParams(new URLSearchParams(`?keyword=${keyword}`));
      dispatch(resetSearchResults());
    }
  }, [keyword]);

  const handleAddtoCart = (productId, stock) => {
    const items = cartItems.items || [];
    const existing = items.find(i => i.productId === productId);
    if (existing && existing.quantity + 1 > stock) {
      return toast({ title: `Only ${existing.quantity} items available`, variant: "destructive" });
    }
    dispatch(addToCart({ userId: user?.id, productId, quantity: 1 })).then((d) => {
      if (d?.payload?.success) {
        dispatch(fetchCartItems(user?.id));
        toast({ title: "Product added to cart" });
      }
    });
  };

  useEffect(() => {
    if (productDetails) setOpenDetailsDialog(true);
  }, [productDetails]);

  return {
    keyword, setKeyword,
    searchResults, isLoading,
    productDetails, openDetailsDialog, setOpenDetailsDialog,
    handleAddtoCart,
    handleGetProductDetails: (id) => dispatch(fetchProductDetails(id))
  };
}
