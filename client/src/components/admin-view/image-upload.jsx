import { FileIcon, UploadCloudIcon, XIcon } from "lucide-react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useEffect, useRef } from "react";
import { Button } from "../ui/button";
import axios from "axios";
import { Skeleton } from "../ui/skeleton";
import { BASE_URL } from "@/config/api";

function ProductImageUpload({
  imageFile,
  setImageFile,
  imageLoadingState,
  uploadedImages,
  setUploadedImages,
  setImageLoadingState,
  isEditMode,
  isCustomStyling = false,
}) {
  const inputRef = useRef(null);

  function handleImageFileChange(event) {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) setImageFile(selectedFile);
  }

  function handleDragOver(event) {
    event.preventDefault();
  }

  function handleDrop(event) {
    event.preventDefault();
    const droppedFile = event.dataTransfer.files?.[0];
    if (droppedFile) setImageFile(droppedFile);
  }

  function handleRemoveImage(indexToRemove) {
    const updatedImages = [...uploadedImages];
    updatedImages.splice(indexToRemove, 1);
    setUploadedImages(updatedImages);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  function handleColorChange(index, newColor) {
    const updatedImages = [...uploadedImages];
    updatedImages[index].color = newColor;
    setUploadedImages(updatedImages);
  }

  async function uploadImageToCloudinary() {
    setImageLoadingState(true);
    const data = new FormData();
    data.append("my_file", imageFile);
    const response = await axios.post(
      `${BASE_URL}/api/admin/products/upload-image`,
      data
    );

    if (response?.data?.success) {
      setUploadedImages([
        ...(uploadedImages || []),
        { url: response.data.result.url, color: "" },
      ]);
      setImageFile(null);
      setImageLoadingState(false);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }

  useEffect(() => {
    if (imageFile !== null) uploadImageToCloudinary();
  }, [imageFile]);

  return (
    <div className={`w-full mt-4 ${isCustomStyling ? "" : "max-w-md mx-auto"}`}>
      <Label className="text-lg font-semibold mb-2 block">Upload Images</Label>
      <div
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className="border-2 border-dashed rounded-lg p-2 overflow-hidden mb-4"
      >
        <Input
          id="image-upload"
          type="file"
          className="hidden"
          ref={inputRef}
          onChange={handleImageFileChange}
        />
        <Label
          htmlFor="image-upload"
          className="flex flex-col items-center justify-center h-32 cursor-pointer"
        >
          <UploadCloudIcon className="w-10 h-10 text-muted-foreground mb-2" />
          <span>Drag & drop or click to upload image</span>
        </Label>
      </div>
      
      {imageLoadingState && (
        <Skeleton className="h-32 bg-gray-100 rounded-lg mb-4" />
      )}

      {uploadedImages && uploadedImages.length > 0 && (
        <div className="grid grid-cols-2 gap-4">
          {uploadedImages.map((imgObj, idx) => (
            <div key={idx} className="relative group rounded-lg border p-2 flex flex-col gap-2">
              <div className="relative overflow-hidden rounded-lg">
                <img 
                  src={imgObj.url} 
                  alt={`Uploaded ${idx}`} 
                  className="w-full h-32 object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button
                    variant="destructive"
                    size="icon"
                    className="h-10 w-10 rounded-full"
                    onClick={() => handleRemoveImage(idx)}
                  >
                    <XIcon className="w-5 h-5" />
                    <span className="sr-only">Remove Image</span>
                  </Button>
                </div>
              </div>
              <Input
                type="text"
                placeholder="Image Color"
                value={imgObj.color}
                onChange={(e) => handleColorChange(idx, e.target.value)}
                className="w-full"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductImageUpload;
