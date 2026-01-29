import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { useNotify, useRedirect } from "react-admin";
import axios from "axios";
import "./css/ProductImageUpdate.css";

const API_BASE = "http://localhost:8080/api";

const ProductImageUpdate = () => {
  const { id } = useParams<{ id: string }>();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const notify = useNotify();
  const redirect = useRedirect();
  const token = localStorage.getItem("jwt-token");

  // Build public image URL from image file name
  const currentImageUrl = useMemo(() => {
    if (!currentImage) return null;
    return `${API_BASE}/public/products/image/${encodeURIComponent(
      currentImage,
    )}`;
  }, [currentImage]);

  // Load current product image
  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get(`${API_BASE}/public/products/${id}`);
        setCurrentImage(res.data?.image ?? null);
        if (res.data?.image) {
          setPreview(
            `${API_BASE}/public/products/image/${encodeURIComponent(
              res.data.image,
            )}`,
          );
        }
      } catch (e) {
        // ignore
      }
    };
    load();
  }, [id]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const selectedFile = event.target.files[0];
      if (!selectedFile.type.startsWith("image/")) {
        notify("Please select an image file", { type: "warning" });
        setFile(null);
        setPreview(null);
        return;
      }
      const maxBytes = 5 * 1024 * 1024;
      if (selectedFile.size > maxBytes) {
        notify("Image must be <= 5MB", { type: "warning" });
        setFile(null);
        setPreview(null);
        return;
      }
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setUploadProgress(0);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      notify("Please select an image", { type: "warning" });
      return;
    }

    // If user selected a file having the same name as existing => skip upload
    if (currentImage && file.name === currentImage) {
      notify("Image unchanged", { type: "info" });
      redirect("/products");
      return;
    }

    const formData = new FormData();
    formData.append("image", file);

    try {
      await axios.put(`${API_BASE}/admin/products/${id}/image`, formData, {
        headers: {
          Authorization: token ? `Bearer ${token}` : undefined,
          "Content-Type": "multipart/form-data",
        },
        onUploadProgress: (evt) => {
          if (!evt.total) return;
          const percent = Math.round((evt.loaded * 100) / evt.total);
          setUploadProgress(percent);
        },
      });

      notify("Image updated successfully", { type: "success" });
      redirect("/products");
    } catch (error) {
      notify("Error updating image", { type: "warning" });
      // eslint-disable-next-line no-console
      console.error(error);
    }
  };

  return (
    <div className="container">
      <h2>Update image for product {id}</h2>
      <div className="image-preview">
        {preview ? (
          <img src={preview} alt="Image preview" className="preview-img" />
        ) : currentImageUrl ? (
          <img src={currentImageUrl} alt="Current image" className="preview-img" />
        ) : (
          <p>No image</p>
        )}
      </div>
      <input type="file" accept="image/*" onChange={handleFileChange} className="file-input" />
      {uploadProgress > 0 && uploadProgress < 100 ? (
        <div style={{ marginTop: 8 }}>{uploadProgress}%</div>
      ) : null}
      <button onClick={handleUpload} className="upload-button">
        Save
      </button>
    </div>
  );
};

export default ProductImageUpdate;
