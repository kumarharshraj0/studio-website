
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "@/config/api";

const initialState = {
  isLoading: false,
  categories: [],
  brands: [],
};

export const fetchCategories = createAsyncThunk("/taxonomy/fetchCategories", async () => {
  const result = await axios.get(`${BASE_URL}/api/admin/taxonomy/categories`);
  return result?.data;
});

export const addCategory = createAsyncThunk("/taxonomy/addCategory", async (formData) => {
  const result = await axios.post(`${BASE_URL}/api/admin/taxonomy/categories`, formData);
  return result?.data;
});

export const updateCategory = createAsyncThunk("/taxonomy/updateCategory", async ({ id, formData }) => {
  const result = await axios.put(`${BASE_URL}/api/admin/taxonomy/categories/${id}`, formData);
  return result?.data;
});

export const deleteCategory = createAsyncThunk("/taxonomy/deleteCategory", async (id) => {
  const result = await axios.delete(`${BASE_URL}/api/admin/taxonomy/categories/${id}`);
  return result?.data;
});

export const fetchBrands = createAsyncThunk("/taxonomy/fetchBrands", async () => {
  const result = await axios.get(`${BASE_URL}/api/admin/taxonomy/brands`);
  return result?.data;
});

export const addBrand = createAsyncThunk("/taxonomy/addBrand", async (formData) => {
  const result = await axios.post(`${BASE_URL}/api/admin/taxonomy/brands`, formData);
  return result?.data;
});

export const updateBrand = createAsyncThunk("/taxonomy/updateBrand", async ({ id, formData }) => {
  const result = await axios.put(`${BASE_URL}/api/admin/taxonomy/brands/${id}`, formData);
  return result?.data;
});

export const deleteBrand = createAsyncThunk("/taxonomy/deleteBrand", async (id) => {
  const result = await axios.delete(`${BASE_URL}/api/admin/taxonomy/brands/${id}`);
  return result?.data;
});

const AdminTaxonomySlice = createSlice({
  name: "adminTaxonomy",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => { state.isLoading = true; })
      .addCase(fetchCategories.fulfilled, (state, action) => { state.isLoading = false; state.categories = action.payload.data; })
      .addCase(fetchCategories.rejected, (state) => { state.isLoading = false; state.categories = []; })
      .addCase(fetchBrands.pending, (state) => { state.isLoading = true; })
      .addCase(fetchBrands.fulfilled, (state, action) => { state.isLoading = false; state.brands = action.payload.data; })
      .addCase(fetchBrands.rejected, (state) => { state.isLoading = false; state.brands = []; });
  },
});

export default AdminTaxonomySlice.reducer;
