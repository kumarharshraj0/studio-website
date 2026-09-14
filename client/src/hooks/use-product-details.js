import { useEffect, useState, useCallback, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, fetchCartItems, addToCartGuest } from "@/store/shop/cart-slice";
import { useToast } from "@/components/ui/use-toast";
import { addReview, getReviews } from "@/store/shop/review-slice";

export function useProductDetails(productDetails) {
  const [reviewMsg, setReviewMsg] = useState("");
  const [rating, setRating] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [mainImage, setMainImage] = useState(productDetails?.image);
  
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { reviews } = useSelector((state) => state.shopReview);
  const { toast } = useToast();

  useEffect(() => {
    if (productDetails !== null) {
      dispatch(getReviews(productDetails?._id));
      setQuantity(1);
      setSelectedSize("");
      setSelectedColor("");
      setMainImage(productDetails?.image);
    }
  }, [productDetails, dispatch]);

  useEffect(() => {
    if (selectedColor && productDetails?.images) {
      const matchingImg = productDetails.images.find(
        (img) => img.color && img.color.toLowerCase() === selectedColor.toLowerCase()
      );
      if (matchingImg && matchingImg.url) {
        setMainImage(matchingImg.url);
      }
    }
  }, [selectedColor, productDetails]);

  const handleAddReview = useCallback(() => {
    if (!isAuthenticated) {
      toast({ title: "Please login to add a review", variant: "destructive" });
      return;
    }
    dispatch(addReview({ 
      productId: productDetails?._id, 
      userId: user?.id, 
      userName: user?.userName, 
      reviewMessage: reviewMsg, 
      reviewValue: rating 
    })).then((data) => {
      if (data.payload.success) {
        setRating(0);
        setReviewMsg("");
        dispatch(getReviews(productDetails?._id));
        toast({ title: "Review added successfully!" });
      }
    });
  }, [dispatch, productDetails?._id, user, reviewMsg, rating, toast, isAuthenticated]);

  const handleAddtoCart = useCallback(() => {
    if (productDetails?.category === "clothing" || productDetails?.sizes?.length > 0 || productDetails?.colors?.length > 0) {
      if (productDetails?.sizes?.length > 0 && !selectedSize) {
        toast({ title: "Please select a size", variant: "destructive" });
        return;
      }
      if (productDetails?.colors?.length > 0 && !selectedColor) {
        toast({ title: "Please select a color", variant: "destructive" });
        return;
      }
    }

    if (!isAuthenticated) {
      dispatch(addToCartGuest({ product: productDetails, quantity, size: selectedSize, color: selectedColor }));
      toast({ title: "Product added to cart" });
      return;
    }

    dispatch(addToCart({ userId: user?.id, productId: productDetails?._id, quantity, size: selectedSize, color: selectedColor }))
      .then((data) => {
        if (data?.payload?.success) {
          dispatch(fetchCartItems(user?.id));
          toast({ title: "Product added to cart" });
        }
      });
  }, [dispatch, user?.id, productDetails, quantity, selectedSize, selectedColor, toast, isAuthenticated]);

  const averageReview = useMemo(() => {
    if (reviews && reviews.length > 0) {
      return reviews.reduce((sum, r) => sum + r.reviewValue, 0) / reviews.length;
    }
    return productDetails?.averageReview || 0;
  }, [reviews, productDetails?.averageReview]);

  return {
    reviewMsg, setReviewMsg,
    rating, setRating,
    quantity, setQuantity,
    selectedSize, setSelectedSize,
    selectedColor, setSelectedColor,
    mainImage, setMainImage,
    reviews,
    averageReview,
    handleAddReview,
    handleAddtoCart,
    user
  };
}
