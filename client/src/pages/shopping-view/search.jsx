import SEO from "../../components/seo";
import React, { useEffect, useState, useCallback } from "react";
import ProductDetailsDialog from "@/components/shopping-view/product-details";
import ShoppingProductTile from "@/components/shopping-view/product-tile";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { fetchProductDetails } from "@/store/shop/products-slice";
import { getSearchResults, resetSearchResults } from "@/store/shop/search-slice";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";

function SearchProducts() {
  const [keyword, setKeyword] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const { searchResults } = useSelector((state) => state.shopSearch);
  const { productDetails } = useSelector((state) => state.shopProducts);
  const { user } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.shopCart);
  const { toast } = useToast();
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);

  useEffect(() => {
    if (keyword && keyword.trim() !== "" && keyword.trim().length > 3) {
      const timer = setTimeout(() => {
        setSearchParams(new URLSearchParams(`?keyword=${keyword}`));
        dispatch(getSearchResults(keyword));
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setSearchParams(new URLSearchParams(`?keyword=${keyword}`));
      dispatch(resetSearchResults());
    }
  }, [keyword]);

  const handleAddtoCart = useCallback((getCurrentProductId, getTotalStock) => {
    dispatch(addToCart({ userId: user?.id, productId: getCurrentProductId, quantity: 1 }))
      .then((data) => {
        if (data?.payload?.success) {
          dispatch(fetchCartItems(user?.id));
          toast({ title: "Product added to cart" });
        }
      });
  }, [dispatch, user?.id, toast]);

  const handleGetProductDetails = useCallback((getCurrentProductId) => {
    dispatch(fetchProductDetails(getCurrentProductId));
  }, [dispatch]);

  useEffect(() => {
    if (productDetails !== null) setOpenDetailsDialog(true);
  }, [productDetails]);

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-20">
      <SEO title="Search" description="Search for your favorite clothing items." keywords="search, find clothes" />
      <div className="container mx-auto px-4 py-20">
        <div className="flex flex-col items-center mb-20 space-y-8">
          <div className="space-y-2 text-center">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-[0.4em]">Intelligence Search</p>
            <h1 className="text-4xl md:text-5xl font-outfit font-bold text-gray-900 uppercase tracking-tighter">Discover Assets.</h1>
          </div>
          <div className="w-full max-w-3xl relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
            <Input
              value={keyword}
              name="keyword"
              onChange={(event) => setKeyword(event.target.value)}
              className="h-20 pl-16 pr-8 rounded-[2rem] border-none shadow-[0_20px_50px_rgba(0,0,0,0.04)] bg-white text-lg font-serif placeholder:text-gray-200 focus-visible:ring-0"
              placeholder="Search by collection, brand, or style..."
            />
          </div>
        </div>

        {!searchResults.length && keyword.length > 3 ? (
          <div className="text-center py-20">
             <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">No assets found for "{keyword}"</p>
          </div>
        ) : null}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
          {searchResults.map((item) => (
            <ShoppingProductTile
              key={item._id}
              handleAddtoCart={handleAddtoCart}
              product={item}
              handleGetProductDetails={handleGetProductDetails}
            />
          ))}
        </div>
      </div>
      <ProductDetailsDialog
        open={openDetailsDialog}
        setOpen={setOpenDetailsDialog}
        productDetails={productDetails}
      />
    </div>
  );
}

export default SearchProducts;
