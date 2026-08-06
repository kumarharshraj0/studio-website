import { createAsyncThunk, createSlice, createSelector } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "@/config/api";

const initialState = {
  isLoading: false,
  productList: [],
  productDetails: null,
  totalPages: 1,
  currentPage: 1,
};

export const fetchAllFilteredProducts = createAsyncThunk(
  "/products/fetchAllProducts",
  async ({ filterParams, sortParams, minPrice, maxPrice, keyword, page = 1, limit = 8 }) => {
    console.log(fetchAllFilteredProducts, "fetchAllFilteredProducts");

    const query = new URLSearchParams({
      ...filterParams,
      sortBy: sortParams,
      minPrice: minPrice || 0,
      maxPrice: maxPrice || 100000,
      keyword: keyword || "",
      page,
      limit
    });

    const result = await axios.get(
      `${BASE_URL}/api/shop/products/get?${query}`
    );

    console.log(result);

    return result?.data;
  }
);

export const fetchProductDetails = createAsyncThunk(
  "/products/fetchProductDetails",
  async (id) => {
    const result = await axios.get(
      `${BASE_URL}/api/shop/products/get/${id}`
    );

    return result?.data;
  }
);

const shoppingProductSlice = createSlice({
  name: "shoppingProducts",
  initialState,
  reducers: {
    setProductDetails: (state) => {
      state.productDetails = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllFilteredProducts.pending, (state, action) => {
        state.isLoading = true;
      })
      .addCase(fetchAllFilteredProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.productList = action.payload.data;
        state.totalPages = action.payload.totalPages || 1;
        state.currentPage = action.payload.currentPage || 1;
      })
      .addCase(fetchAllFilteredProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.productList = [];
      })

      .addCase(fetchProductDetails.pending, (state, action) => {
        state.isLoading = true;
      })
      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        state.isLoading = false;
        state.productDetails = action.payload.data;
      })
      .addCase(fetchProductDetails.rejected, (state, action) => {
        state.isLoading = false;
        state.productDetails = null;
      });
  },
});

export const { setProductDetails } = shoppingProductSlice.actions;

// Memoized Selectors
const selectShopProductsState = (state) => state.shopProducts;

export const selectProductList = createSelector(
  [selectShopProductsState],
  (shopProducts) => shopProducts.productList
);

export const selectProductDetails = createSelector(
  [selectShopProductsState],
  (shopProducts) => shopProducts.productDetails
);

export const selectProductsLoading = createSelector(
  [selectShopProductsState],
  (shopProducts) => shopProducts.isLoading
);

export default shoppingProductSlice.reducer;

