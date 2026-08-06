import axios from "axios";
import { createSlice, createAsyncThunk, createSelector } from "@reduxjs/toolkit";
import { BASE_URL } from "@/config/api";

const initialState = {
  cartItems: { items: [] },
  isLoading: false,
};

export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async ({ userId, productId, quantity, size, color }) => {
    const response = await axios.post(
      `${BASE_URL}/api/shop/cart/add`,
      {
        userId,
        productId,
        quantity,
        size,
        color
      }
    );

    return response.data;
  }
);

export const syncCartItems = createAsyncThunk(
  "cart/syncCartItems",
  async ({ userId, items }) => {
    const response = await axios.post(
      `${BASE_URL}/api/shop/cart/sync`,
      {
        userId,
        items,
      }
    );

    return response.data;
  }
);

export const fetchCartItems = createAsyncThunk(
  "cart/fetchCartItems",
  async (userId) => {
    const response = await axios.get(
      `${BASE_URL}/api/shop/cart/get/${userId}`
    );

    return response.data;
  }
);

export const deleteCartItem = createAsyncThunk(
  "cart/deleteCartItem",
  async ({ userId, productId, size, color }) => {
    const response = await axios.delete(
      `${BASE_URL}/api/shop/cart/${userId}/${productId}/${size || "undefined"}/${color || "undefined"}`
    );

    return response.data;
  }
);

export const updateCartQuantity = createAsyncThunk(
  "cart/updateCartQuantity",
  async ({ userId, productId, quantity, size, color }) => {
    const response = await axios.put(
      `${BASE_URL}/api/shop/cart/update-cart`,
      {
        userId,
        productId,
        quantity,
        size,
        color
      }
    );

    return response.data;
  }
);

const shoppingCartSlice = createSlice({
  name: "shoppingCart",
  initialState,
  reducers: {
    addToCartGuest: (state, action) => {
      const { product, quantity, size, color } = action.payload;
      if (!state.cartItems || !state.cartItems.items) {
        state.cartItems = { items: [] };
      }
      
      const index = state.cartItems.items.findIndex(
        (item) => item.productId === product?._id && item.size === size && item.color === color
      );

      if (index === -1) {
        state.cartItems.items.push({
          productId: product?._id,
          title: product?.title,
          image: product?.image,
          price: product?.price,
          salePrice: product?.salePrice,
          quantity,
          size,
          color
        });
      } else {
        state.cartItems.items[index].quantity += quantity;
      }
      localStorage.setItem("cartItems", JSON.stringify(state.cartItems.items));
    },
    deleteCartItemGuest: (state, action) => {
      const { productId, size, color } = action.payload;
      if (state.cartItems?.items) {
        state.cartItems.items = state.cartItems.items.filter(
          (item) => !(item.productId === productId && item.size === size && item.color === color)
        );
        localStorage.setItem("cartItems", JSON.stringify(state.cartItems.items));
      }
    },
    updateCartQuantityGuest: (state, action) => {
      const { productId, quantity, size, color } = action.payload;
      if (state.cartItems?.items) {
        const index = state.cartItems.items.findIndex(
          (item) => item.productId === productId && item.size === size && item.color === color
        );
        if (index !== -1) {
          state.cartItems.items[index].quantity = quantity;
        }
        localStorage.setItem("cartItems", JSON.stringify(state.cartItems.items));
      }
    },
    setCartItemsGuest: (state, action) => {
      state.cartItems = { items: action.payload };
    },
    clearCartGuest: (state) => {
      state.cartItems = { items: [] };
      localStorage.removeItem("cartItems");
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(addToCart.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.cartItems = action.payload.data;
      })
      .addCase(addToCart.rejected, (state) => {
        state.isLoading = false;
        state.cartItems = { items: [] };
      })
      .addCase(syncCartItems.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(syncCartItems.fulfilled, (state, action) => {
        state.isLoading = false;
        state.cartItems = action.payload.data;
      })
      .addCase(syncCartItems.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(fetchCartItems.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchCartItems.fulfilled, (state, action) => {
        state.isLoading = false;
        state.cartItems = action.payload.data;
      })
      .addCase(fetchCartItems.rejected, (state) => {
        state.isLoading = false;
        state.cartItems = { items: [] };
      })
      .addCase(updateCartQuantity.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateCartQuantity.fulfilled, (state, action) => {
        state.isLoading = false;
        state.cartItems = action.payload.data;
      })
      .addCase(updateCartQuantity.rejected, (state) => {
        state.isLoading = false;
        state.cartItems = { items: [] };
      })
      .addCase(deleteCartItem.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteCartItem.fulfilled, (state, action) => {
        state.isLoading = false;
        state.cartItems = action.payload.data;
      })
      .addCase(deleteCartItem.rejected, (state) => {
        state.isLoading = false;
        state.cartItems = { items: [] };
      });
  },
});

export const { 
  addToCartGuest, 
  deleteCartItemGuest, 
  updateCartQuantityGuest, 
  setCartItemsGuest,
  clearCartGuest
} = shoppingCartSlice.actions;

// Memoized Selectors
const selectShopCartState = (state) => state.shopCart;

export const selectCartItems = createSelector(
  [selectShopCartState],
  (shopCart) => shopCart.cartItems
);

export const selectCartLoading = createSelector(
  [selectShopCartState],
  (shopCart) => shopCart.isLoading
);

export default shoppingCartSlice.reducer;
