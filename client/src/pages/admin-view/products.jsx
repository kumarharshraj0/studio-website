import ProductImageUpload from "@/components/admin-view/image-upload";
import AdminProductTile from "@/components/admin-view/product-tile";
import CommonForm from "@/components/common/form";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useToast } from "@/components/ui/use-toast";
import { addProductFormElements } from "@/config";
import {
  addNewProduct,
  deleteProduct,
  editProduct,
  fetchAllProducts,
} from "@/store/admin/products-slice";
import { Fragment, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const initialState = {
  title: "",
  description: "",
  category: "",
  brand: "",
  price: "",
  salePrice: "",
  totalStock: "",
  averageReview: 0,
  colors: "",
  sizes: "",
};

function AdminProducts() {
  const [openCreateProductsSheet, setOpenCreateProductsSheet] = useState(false);
  const [formData, setFormData] = useState(initialState);
  const [imageFile, setImageFile] = useState(null);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [imageLoadingState, setImageLoadingState] = useState(false);
  const [currentEditedId, setCurrentEditedId] = useState(null);

  const { productList } = useSelector((state) => state.adminProducts);
  const dispatch = useDispatch();
  const { toast } = useToast();

  function onSubmit(event) {
    event.preventDefault();

    const processedFormData = { ...formData };
    if (typeof processedFormData.colors === "string") {
      processedFormData.colors = processedFormData.colors.split(",").map((c) => c.trim().toLowerCase()).filter(Boolean);
    }
    if (typeof processedFormData.sizes === "string") {
      processedFormData.sizes = processedFormData.sizes.split(",").map((s) => s.trim().toUpperCase()).filter(Boolean);
    }
    const processedImages = uploadedImages.map(img => ({...img, color: (img.color || "").toLowerCase()}));

    currentEditedId !== null
      ? dispatch(
          editProduct({
            id: currentEditedId,
            formData: {
              ...processedFormData,
              images: processedImages,
              image: processedImages.length > 0 ? processedImages[0].url : "",
            },
          })
        ).then((data) => {
          if (data?.payload?.success) {
            dispatch(fetchAllProducts());
            setFormData(initialState);
            setOpenCreateProductsSheet(false);
            setCurrentEditedId(null);
            setUploadedImages([]);
          }
        })
      : dispatch(
          addNewProduct({
            ...processedFormData,
            images: processedImages,
            image: processedImages.length > 0 ? processedImages[0].url : "",
          })
        ).then((data) => {
          if (data?.payload?.success) {
            dispatch(fetchAllProducts());
            setOpenCreateProductsSheet(false);
            setImageFile(null);
            setFormData(initialState);
            setUploadedImages([]);
            toast({
              title: "Product add successfully",
            });
          }
        });
  }

  function handleDelete(getCurrentProductId) {
    dispatch(deleteProduct(getCurrentProductId)).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchAllProducts());
      }
    });
  }

  function isFormValid() {
    return Object.keys(formData)
      .filter((currentKey) => currentKey !== "averageReview" && currentKey !== "colors" && currentKey !== "sizes")
      .map((key) => formData[key] !== "")
      .every((item) => item);
  }

  useEffect(() => {
    dispatch(fetchAllProducts());
  }, [dispatch]);

  return (
    <Fragment>
      <div className="mb-5 w-full flex justify-end">
        <Button onClick={() => setOpenCreateProductsSheet(true)}>
          Add New Product
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
        {productList && productList.length > 0
          ? productList.map((productItem) => (
              <AdminProductTile
                key={productItem._id}
                setFormData={(data) => {
                  setFormData({
                    ...data,
                    colors: Array.isArray(data.colors) ? data.colors.join(", ") : "",
                    sizes: Array.isArray(data.sizes) ? data.sizes.join(", ") : "",
                  });
                }}
                setOpenCreateProductsSheet={setOpenCreateProductsSheet}
                setCurrentEditedId={setCurrentEditedId}
                product={productItem}
                handleDelete={handleDelete}
                setUploadedImageUrl={(url) => {
                   if (productItem.images && productItem.images.length > 0) {
                     setUploadedImages(productItem.images);
                   } else if (url) {
                     setUploadedImages([{ url, color: "" }]);
                   } else {
                     setUploadedImages([]);
                   }
                }}
              />
            ))
          : null}
      </div>
      <Sheet
        open={openCreateProductsSheet}
        onOpenChange={() => {
          setOpenCreateProductsSheet(false);
          setCurrentEditedId(null);
          setFormData(initialState);
          setUploadedImages([]);
        }}
      >
        <SheetContent side="right" className="overflow-auto">
          <SheetHeader>
            <SheetTitle>
              {currentEditedId !== null ? "Edit Product" : "Add New Product"}
            </SheetTitle>
          </SheetHeader>
          <ProductImageUpload
            imageFile={imageFile}
            setImageFile={setImageFile}
            uploadedImages={uploadedImages}
            setUploadedImages={setUploadedImages}
            setImageLoadingState={setImageLoadingState}
            imageLoadingState={imageLoadingState}
            isEditMode={currentEditedId !== null}
          />
          <div className="py-6">
            <CommonForm
              onSubmit={onSubmit}
              formData={formData}
              setFormData={setFormData}
              buttonText={currentEditedId !== null ? "Edit" : "Add"}
              formControls={addProductFormElements}
              isButtonDisabled={!isFormValid()}
            />
          </div>
        </SheetContent>
      </Sheet>
    </Fragment>
  );
}

export default AdminProducts;
