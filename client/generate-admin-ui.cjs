const fs = require('fs');
const path = require('path');

// 1. Redux Slice
const sliceContent = `
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "@/config/api";

const initialState = {
  isLoading: false,
  categories: [],
  brands: [],
};

export const fetchCategories = createAsyncThunk("/taxonomy/fetchCategories", async () => {
  const result = await axios.get(\`\${BASE_URL}/api/admin/taxonomy/categories\`);
  return result?.data;
});

export const addCategory = createAsyncThunk("/taxonomy/addCategory", async (formData) => {
  const result = await axios.post(\`\${BASE_URL}/api/admin/taxonomy/categories\`, formData);
  return result?.data;
});

export const updateCategory = createAsyncThunk("/taxonomy/updateCategory", async ({ id, formData }) => {
  const result = await axios.put(\`\${BASE_URL}/api/admin/taxonomy/categories/\${id}\`, formData);
  return result?.data;
});

export const deleteCategory = createAsyncThunk("/taxonomy/deleteCategory", async (id) => {
  const result = await axios.delete(\`\${BASE_URL}/api/admin/taxonomy/categories/\${id}\`);
  return result?.data;
});

export const fetchBrands = createAsyncThunk("/taxonomy/fetchBrands", async () => {
  const result = await axios.get(\`\${BASE_URL}/api/admin/taxonomy/brands\`);
  return result?.data;
});

export const addBrand = createAsyncThunk("/taxonomy/addBrand", async (formData) => {
  const result = await axios.post(\`\${BASE_URL}/api/admin/taxonomy/brands\`, formData);
  return result?.data;
});

export const updateBrand = createAsyncThunk("/taxonomy/updateBrand", async ({ id, formData }) => {
  const result = await axios.put(\`\${BASE_URL}/api/admin/taxonomy/brands/\${id}\`, formData);
  return result?.data;
});

export const deleteBrand = createAsyncThunk("/taxonomy/deleteBrand", async (id) => {
  const result = await axios.delete(\`\${BASE_URL}/api/admin/taxonomy/brands/\${id}\`);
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
`;
fs.writeFileSync(path.join(__dirname, 'src/store/admin/taxonomy-slice.js'), sliceContent);

// 2. Admin Taxonomy Page
const pageContent = `
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories, addCategory, updateCategory, deleteCategory, fetchBrands, addBrand, updateBrand, deleteBrand } from "@/store/admin/taxonomy-slice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { Trash2, Edit } from "lucide-react";

function AdminTaxonomy() {
  const dispatch = useDispatch();
  const { categories, brands } = useSelector(state => state.adminTaxonomy);
  const { toast } = useToast();

  const [catForm, setCatForm] = useState({ name: "", id: "", image: "" });
  const [editingCatId, setEditingCatId] = useState(null);

  const [brandForm, setBrandForm] = useState({ name: "", id: "", image: "" });
  const [editingBrandId, setEditingBrandId] = useState(null);

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchBrands());
  }, [dispatch]);

  const handleSaveCategory = () => {
    if (editingCatId) {
      dispatch(updateCategory({ id: editingCatId, formData: catForm })).then(data => {
        if (data.payload?.success) { toast({ title: "Updated category!" }); dispatch(fetchCategories()); setCatForm({name:"",id:"",image:""}); setEditingCatId(null); }
      });
    } else {
      dispatch(addCategory(catForm)).then(data => {
        if (data.payload?.success) { toast({ title: "Added category!" }); dispatch(fetchCategories()); setCatForm({name:"",id:"",image:""}); }
      });
    }
  };

  const handleSaveBrand = () => {
    if (editingBrandId) {
      dispatch(updateBrand({ id: editingBrandId, formData: brandForm })).then(data => {
        if (data.payload?.success) { toast({ title: "Updated brand!" }); dispatch(fetchBrands()); setBrandForm({name:"",id:"",image:""}); setEditingBrandId(null); }
      });
    } else {
      dispatch(addBrand(brandForm)).then(data => {
        if (data.payload?.success) { toast({ title: "Added brand!" }); dispatch(fetchBrands()); setBrandForm({name:"",id:"",image:""}); }
      });
    }
  };

  return (
    <div className="p-8 space-y-12">
      <h1 className="text-3xl font-bold">Manage Taxonomy (Categories & Brands)</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Categories Section */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border space-y-6">
          <h2 className="text-xl font-bold">Categories</h2>
          <div className="flex gap-2">
            <Input placeholder="Name" value={catForm.name} onChange={e => setCatForm({...catForm, name: e.target.value})} />
            <Input placeholder="ID (e.g. men)" value={catForm.id} disabled={!!editingCatId} onChange={e => setCatForm({...catForm, id: e.target.value})} />
            <Input placeholder="Image URL" value={catForm.image} onChange={e => setCatForm({...catForm, image: e.target.value})} />
            <Button onClick={handleSaveCategory}>{editingCatId ? "Update" : "Add"}</Button>
          </div>
          <div className="space-y-4">
            {categories.map(cat => (
              <div key={cat.id} className="flex justify-between items-center bg-gray-50 p-4 rounded-xl">
                <div>
                  <p className="font-bold">{cat.name}</p>
                  <p className="text-xs text-gray-500">ID: {cat.id}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" onClick={() => { setEditingCatId(cat.id); setCatForm({ name: cat.name, id: cat.id, image: cat.image||"" }); }}><Edit className="w-4 h-4" /></Button>
                  <Button variant="destructive" size="icon" onClick={() => dispatch(deleteCategory(cat.id)).then(() => { toast({title:"Deleted!"}); dispatch(fetchCategories()) })}><Trash2 className="w-4 h-4" /></Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Brands Section */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border space-y-6">
          <h2 className="text-xl font-bold">Brands</h2>
          <div className="flex gap-2">
            <Input placeholder="Name" value={brandForm.name} onChange={e => setBrandForm({...brandForm, name: e.target.value})} />
            <Input placeholder="ID (e.g. nike)" value={brandForm.id} disabled={!!editingBrandId} onChange={e => setBrandForm({...brandForm, id: e.target.value})} />
            <Input placeholder="Image URL" value={brandForm.image} onChange={e => setBrandForm({...brandForm, image: e.target.value})} />
            <Button onClick={handleSaveBrand}>{editingBrandId ? "Update" : "Add"}</Button>
          </div>
          <div className="space-y-4">
            {brands.map(brand => (
              <div key={brand.id} className="flex justify-between items-center bg-gray-50 p-4 rounded-xl">
                <div>
                  <p className="font-bold">{brand.name}</p>
                  <p className="text-xs text-gray-500">ID: {brand.id}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" onClick={() => { setEditingBrandId(brand.id); setBrandForm({ name: brand.name, id: brand.id, image: brand.image||"" }); }}><Edit className="w-4 h-4" /></Button>
                  <Button variant="destructive" size="icon" onClick={() => dispatch(deleteBrand(brand.id)).then(() => { toast({title:"Deleted!"}); dispatch(fetchBrands()) })}><Trash2 className="w-4 h-4" /></Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminTaxonomy;
`;
fs.writeFileSync(path.join(__dirname, 'src/pages/admin-view/taxonomy.jsx'), pageContent);

console.log("Frontend admin taxonomy files generated.");
