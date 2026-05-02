import AdminProductTile from "./product-tile";
import ProductImageUpload from "./image-upload";
import CommonForm from "@/components/common/form";
import { addProductFormElements } from "@/config";
import { SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

export function AdminProductGrid({ products, onEdit, onDelete }) {
  return (
    <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
      {products.map((item) => (
        <AdminProductTile
          key={item._id}
          product={item}
          setFormData={onEdit}
          setOpenCreateProductsSheet={() => {}} // Controlled by parent
          setCurrentEditedId={() => {}} // Controlled by parent
          handleDelete={onDelete}
        />
      ))}
    </div>
  );
}

export function AdminProductForm({ 
  formData, setFormData, onSubmit, isBtnDisabled, 
  imageFile, setImageFile, uploadedImageUrl, setUploadedImageUrl,
  imageLoadingState, setImageLoadingState, isEditMode
}) {
  return (
    <SheetContent side="right" className="overflow-auto bg-white">
      <SheetHeader>
        <SheetTitle>{isEditMode ? "Edit Product" : "Add New Product"}</SheetTitle>
      </SheetHeader>
      <ProductImageUpload
        imageFile={imageFile}
        setImageFile={setImageFile}
        uploadedImageUrl={uploadedImageUrl}
        setUploadedImageUrl={setUploadedImageUrl}
        setImageLoadingState={setImageLoadingState}
        imageLoadingState={imageLoadingState}
        isEditMode={isEditMode}
      />
      <div className="py-6">
        <CommonForm
          onSubmit={onSubmit}
          formData={formData}
          setFormData={setFormData}
          buttonText={isEditMode ? "Update Product" : "Create Product"}
          formControls={addProductFormElements}
          isBtnDisabled={isBtnDisabled}
        />
      </div>
    </SheetContent>
  );
}
