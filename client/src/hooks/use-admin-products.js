import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useToast } from "@/components/ui/use-toast";
import { 
  addNewProduct, 
  deleteProduct, 
  editProduct, 
  fetchAllProducts 
} from "@/store/admin/products-slice";

const initialFormData = {
  image: null,
  title: "",
  description: "",
  category: "",
  brand: "",
  price: "",
  salePrice: "",
  totalStock: "",
  averageReview: 0,
};

export function useAdminProducts() {
  const [formData, setFormData] = useState(initialFormData);
  const [openCreateProductsSheet, setOpenCreateProductsSheet] = useState(false);
  const [currentEditedId, setCurrentEditedId] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const [imageLoadingState, setImageLoadingState] = useState(false);

  const { productList } = useSelector((state) => state.adminProducts);
  const dispatch = useDispatch();
  const { toast } = useToast();

  const isFormValid = () => {
    return Object.keys(formData)
      .filter((currentKey) => currentKey !== "averageReview")
      .map((key) => formData[key] !== "")
      .every((item) => item);
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const action = currentEditedId !== null 
      ? editProduct({ id: currentEditedId, formData })
      : addNewProduct({ ...formData, image: uploadedImageUrl });

    dispatch(action).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchAllProducts());
        setOpenCreateProductsSheet(false);
        setFormData(initialFormData);
        setCurrentEditedId(null);
        toast({ title: `Product ${currentEditedId ? 'updated' : 'added'} successfully` });
      }
    });
  };

  const handleDelete = (id) => {
    dispatch(deleteProduct(id)).then((data) => {
      if (data?.payload?.success) dispatch(fetchAllProducts());
    });
  };

  useEffect(() => {
    dispatch(fetchAllProducts());
  }, [dispatch]);

  return {
    formData, setFormData,
    openCreateProductsSheet, setOpenCreateProductsSheet,
    currentEditedId, setCurrentEditedId,
    imageFile, setImageFile,
    uploadedImageUrl, setUploadedImageUrl,
    imageLoadingState, setImageLoadingState,
    productList,
    isFormValid, onSubmit, handleDelete,
    initialFormData
  };
}
