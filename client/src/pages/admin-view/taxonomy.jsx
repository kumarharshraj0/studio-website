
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
