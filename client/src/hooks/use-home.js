import { useEffect, useState, useRef, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchAllFilteredProducts, fetchProductDetails } from "@/store/shop/products-slice";
import { addToCart, fetchCartItems, addToCartGuest } from "@/store/shop/cart-slice";
import { getFeatureImages } from "@/store/common-slice";
import { useToast } from "@/components/ui/use-toast";

export const studioBanners = [
  {
    image: "/banners/hero-1-small.webp",
    title: "The Editorial Collection",
    subtitle: "Essence of Minimalism",
    align: "items-start",
    text: "text-left"
  },
  {
    image: "/banners/hero-2-small.webp",
    title: "Urban Architecture",
    subtitle: "Streetwear Reimagined",
    align: "items-center",
    text: "text-center"
  },
  {
    image: "/banners/hero-3-small.webp",
    title: "Seasonal Narrative",
    subtitle: "Tropical Escape 2024",
    align: "items-end",
    text: "text-right"
  }
];


export function useHome() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toast } = useToast();

  const { productList, productDetails } = useSelector((state) => state.shopProducts);
  const { featureImageList } = useSelector((state) => state.commonFeature);
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const offerScrollRef = useRef(null);
  const collectionScrollRef = useRef(null);
  const brandScrollRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % studioBanners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    dispatch(fetchAllFilteredProducts({ filterParams: {}, sortParams: "price-lowtohigh" }));
    dispatch(getFeatureImages());
  }, [dispatch]);

  useEffect(() => {
    if (productDetails !== null) setOpenDetailsDialog(true);
  }, [productDetails]);

  const handleGetProductDetails = useCallback((getCurrentProductId) => {
    dispatch(fetchProductDetails(getCurrentProductId));
  }, [dispatch]);

  const handleAddtoCart = useCallback((getCurrentProductId) => {
    if (!isAuthenticated) {
      const product = productList.find(p => p._id === getCurrentProductId);
      if (product) {
        dispatch(addToCartGuest({ product, quantity: 1 }));
        toast({ title: "Added to Bag" });
      }
      return;
    }

    dispatch(addToCart({ userId: user?.id, productId: getCurrentProductId, quantity: 1 }))
      .then((data) => {
        if (data?.payload?.success) {
          dispatch(fetchCartItems(user?.id));
          toast({ title: "Added to Bag" });
        }
      });
  }, [dispatch, user?.id, isAuthenticated, productList, toast]);

  const scroll = useCallback((ref, direction) => {
    if (ref.current) {
      // Use a fixed value based on card width (300px) + gap (20px) to avoid forced reflow
      const scrollAmount = direction === 'left' ? -320 : 320;
      ref.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  }, []);


  return {
    currentSlide, setCurrentSlide,
    openDetailsDialog, setOpenDetailsDialog,
    productList, productDetails,
    featureImageList,
    offerScrollRef, collectionScrollRef, brandScrollRef,
    handleGetProductDetails, handleAddtoCart, scroll,
    navigate
  };
}
