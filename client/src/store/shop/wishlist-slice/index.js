import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "@/config/api";

const initialState = {
  wishlistItems: { items: [] },
  isLoading: false,
};

export const addToWishlist = createAsyncThunk(
  "/wishlist/addToWishlist",
  async ({ userId, productId }) => {
    const response = await axios.post(
      `${BASE_URL}/api/shop/wishlist/add`,
      {
        userId,
        productId,
      }
    );

    return response.data;
  }
);

export const syncWishlistItems = createAsyncThunk(
  "/wishlist/syncWishlistItems",
  async ({ userId, items }) => {
    const response = await axios.post(
      `${BASE_URL}/api/shop/wishlist/sync`,
      {
        userId,
        items,
      }
    );

    return response.data;
  }
);

export const fetchWishlistItems = createAsyncThunk(
  "/wishlist/fetchWishlistItems",
  async (userId) => {
    const response = await axios.get(
      `${BASE_URL}/api/shop/wishlist/get/${userId}`
    );

    return response.data;
  }
);

export const deleteWishlistItem = createAsyncThunk(
  "/wishlist/deleteWishlistItem",
  async ({ userId, productId }) => {
    const response = await axios.delete(
      `${BASE_URL}/api/shop/wishlist/delete/${userId}/${productId}`
    );

    return response.data;
  }
);

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    addToWishlistGuest: (state, action) => {
      const { product } = action.payload;
      if (!state.wishlistItems) state.wishlistItems = { items: [] };
      if (!state.wishlistItems.items) state.wishlistItems.items = [];

      const exists = state.wishlistItems.items.some(item => item.productId === product?._id);
      
      if (!exists) {
        state.wishlistItems.items.push({
          productId: product?._id,
          title: product?.title,
          image: product?.image,
          price: product?.price,
          salePrice: product?.salePrice,
        });
        localStorage.setItem("wishlistItems", JSON.stringify(state.wishlistItems.items));
      }
    },
    deleteWishlistItemGuest: (state, action) => {
      const { productId } = action.payload;
      if (state.wishlistItems?.items) {
        state.wishlistItems.items = state.wishlistItems.items.filter(
          (item) => item.productId !== productId
        );
        localStorage.setItem("wishlistItems", JSON.stringify(state.wishlistItems.items));
      }
    },
    setWishlistItemsGuest: (state, action) => {
      state.wishlistItems = { items: action.payload };
    },
    clearWishlistGuest: (state) => {
      state.wishlistItems = { items: [] };
      localStorage.removeItem("wishlistItems");
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(addToWishlist.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addToWishlist.fulfilled, (state, action) => {
        state.isLoading = false;
        state.wishlistItems = action.payload.data;
      })
      .addCase(addToWishlist.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(syncWishlistItems.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(syncWishlistItems.fulfilled, (state, action) => {
        state.isLoading = false;
        state.wishlistItems = action.payload.data;
      })
      .addCase(syncWishlistItems.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(fetchWishlistItems.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchWishlistItems.fulfilled, (state, action) => {
        state.isLoading = false;
        state.wishlistItems = action.payload.data;
      })
      .addCase(fetchWishlistItems.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(deleteWishlistItem.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteWishlistItem.fulfilled, (state, action) => {
        state.isLoading = false;
        state.wishlistItems = action.payload.data;
      })
      .addCase(deleteWishlistItem.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { 
  addToWishlistGuest, 
  deleteWishlistItemGuest, 
  setWishlistItemsGuest,
  clearWishlistGuest
} = wishlistSlice.actions;

export default wishlistSlice.reducer;
