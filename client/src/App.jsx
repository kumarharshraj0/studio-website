import { Route, Routes } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, lazy, Suspense } from "react";
import { checkAuth } from "./store/auth-slice";
import { 
  fetchWishlistItems, 
  setWishlistItemsGuest, 
  syncWishlistItems,
  clearWishlistGuest
} from "./store/shop/wishlist-slice";
import { 
  setCartItemsGuest, 
  syncCartItems,
  fetchCartItems,
  clearCartGuest
} from "./store/shop/cart-slice";
import CheckAuth from "./components/common/check-auth";
import LoadingSkeleton from "./components/common/loading-skeleton";

// Lazy loading components
const AuthLayout = lazy(() => import("./components/auth/layout"));
const AuthLogin = lazy(() => import("./pages/auth/login"));
const AuthRegister = lazy(() => import("./pages/auth/register"));
const AdminLayout = lazy(() => import("./components/admin-view/layout"));
const AdminDashboard = lazy(() => import("./pages/admin-view/dashboard"));
const AdminProducts = lazy(() => import("./pages/admin-view/products"));
const AdminOrders = lazy(() => import("./pages/admin-view/orders"));
const AdminFeatures = lazy(() => import("./pages/admin-view/features"));
const AdminTaxonomy = lazy(() => import("./pages/admin-view/taxonomy"));
const ShoppingLayout = lazy(() => import("./components/shopping-view/layout"));
const ShoppingHome = lazy(() => import("./pages/shopping-view/home"));
const ShoppingListing = lazy(() => import("./pages/shopping-view/listing"));
const ShoppingCheckout = lazy(() => import("./pages/shopping-view/checkout"));
const ShoppingAccount = lazy(() => import("./pages/shopping-view/account"));
const ShoppingCart = lazy(() => import("./pages/shopping-view/cart"));
const SearchProducts = lazy(() => import("./pages/shopping-view/search"));
const WishlistPage = lazy(() => import("./pages/shopping-view/wishlist"));
const PaymentSuccessPage = lazy(() => import("./pages/shopping-view/payment-success"));
const UnauthPage = lazy(() => import("./pages/unauth-page"));
const NotFound = lazy(() => import("./pages/not-found"));
const OrderStatus = lazy(() => import("./pages/shopping-view/order-status"));
const ShippingDelivery = lazy(() => import("./pages/shopping-view/shipping-delivery"));
const ReturnsExchanges = lazy(() => import("./pages/shopping-view/returns-exchanges"));
const ContactUs = lazy(() => import("./pages/shopping-view/contact-us"));
const PrivacyPolicy = lazy(() => import("./pages/shopping-view/privacy-policy"));

function App() {
  const { user, isAuthenticated, isLoading } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  // Handle Syncing after Authentication
  useEffect(() => {
    if (isAuthenticated && user?.id) {
      const storedCart = JSON.parse(localStorage.getItem("cartItems") || "[]");
      const storedWishlist = JSON.parse(localStorage.getItem("wishlistItems") || "[]");

      if (storedCart.length > 0) {
        dispatch(syncCartItems({ userId: user.id, items: storedCart })).then(() => {
          dispatch(fetchCartItems(user.id));
          dispatch(clearCartGuest());
        });
      } else {
        dispatch(fetchCartItems(user.id));
      }

      if (storedWishlist.length > 0) {
        dispatch(syncWishlistItems({ userId: user.id, items: storedWishlist })).then(() => {
          dispatch(fetchWishlistItems(user.id));
          dispatch(clearWishlistGuest());
        });
      } else {
        dispatch(fetchWishlistItems(user.id));
      }
    }
  }, [dispatch, isAuthenticated, user]);

  // Handle Loading Guest Items if not Authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      const storedCart = JSON.parse(localStorage.getItem("cartItems") || "[]");
      const storedWishlist = JSON.parse(localStorage.getItem("wishlistItems") || "[]");
      if (storedCart.length > 0) dispatch(setCartItemsGuest(storedCart));
      if (storedWishlist.length > 0) dispatch(setWishlistItemsGuest(storedWishlist));
    }
  }, [dispatch, isAuthenticated, isLoading]);

  if (isLoading) return <LoadingSkeleton />;

  return (
    <div className="flex flex-col overflow-hidden bg-white">
      <Suspense fallback={<LoadingSkeleton />}>
        <Routes>

          <Route
            path="/auth"
            element={
              <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                <AuthLayout />
              </CheckAuth>
            }
          >
            <Route path="login" element={<AuthLogin />} />
            <Route path="register" element={<AuthRegister />} />
          </Route>
          <Route
            path="/admin"
            element={
              <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                <AdminLayout />
              </CheckAuth>
            }
          >
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="features" element={<AdminFeatures />} />
            <Route path="taxonomy" element={<AdminTaxonomy />} />
          </Route>
          <Route
            path="/"
            element={
              <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                <ShoppingLayout />
              </CheckAuth>
            }
          >
            <Route path="home" element={<ShoppingHome />} />
            <Route path="listing" element={<ShoppingListing />} />
            <Route path="checkout" element={<ShoppingCheckout />} />
            <Route path="account" element={<ShoppingAccount />} />
            <Route path="cart" element={<ShoppingCart />} />
            <Route path="wishlist" element={<WishlistPage />} />
            <Route path="payment-success" element={<PaymentSuccessPage />} />
            <Route path="search" element={<SearchProducts />} />
            <Route path="order-status" element={<OrderStatus />} />
            <Route path="shipping-delivery" element={<ShippingDelivery />} />
            <Route path="returns-exchanges" element={<ReturnsExchanges />} />
            <Route path="contact-us" element={<ContactUs />} />
            <Route path="privacy-policy" element={<PrivacyPolicy />} />
          </Route>
          <Route path="/unauth-page" element={<UnauthPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;
