import React, { useState } from "react";
import {
  Create,
  SimpleForm,
  TextInput,
  NumberInput,
  ReferenceInput,
  SelectInput,
  required,
  minValue,
  maxValue,
  useNotify,
  useRedirect,
  useDataProvider,
  FormDataConsumer,
} from "react-admin";
import axios from "axios";

export const ProductCreate = () => {
  const notify = useNotify();
  const redirect = useRedirect();
  const dataProvider = useDataProvider();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number>(0);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const selected = event.target.files[0];
      if (!selected.type.startsWith("image/")) {
        notify("Please select an image file", { type: "warning" });
        setFile(null);
        setPreview(null);
        return;
      }
      const maxBytes = 5 * 1024 * 1024;
      if (selected.size > maxBytes) {
        notify("Image must be <= 5MB", { type: "warning" });
        setFile(null);
        setPreview(null);
        return;
      }
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
    } else {
      setFile(null);
      setPreview(null);
    }
  };

  const handleSubmit = async (values: any) => {
    try {
      const price = Number(values?.price ?? 0);
      const discount = Number(values?.discount ?? 0);
      const special = price * (1 - Math.min(Math.max(discount, 0), 100) / 100);
      const payload = { ...values, specialPrice: isFinite(special) ? Number(special.toFixed(2)) : 0 };
      const createRes = await dataProvider.create("products", { data: payload });
      const created = createRes.data as any;
      const newId = created.productId || created.id;

      if (file && newId) {
        const formData = new FormData();
        formData.append("image", file);
        const token = localStorage.getItem("jwt-token");
        await axios.put(
          `http://localhost:8080/api/admin/products/${newId}/image`,
          formData,
          {
            headers: {
              Authorization: token ? `Bearer ${token}` : undefined,
              "Content-Type": "multipart/form-data",
            },
            onUploadProgress: (evt) => {
              if (!evt.total) return;
              const percent = Math.round((evt.loaded * 100) / evt.total);
              setUploadProgress(percent);
            },
          },
        );
      }

      notify("Product created successfully", { type: "success" });
      redirect("/products");
    } catch (e: any) {
      console.error("Create product failed", e?.response?.data || e);
      notify("Failed to create product", { type: "warning" });
    }
  };

  return (
    <Create title="Create Product">
      <SimpleForm onSubmit={handleSubmit}>
        <ReferenceInput
          source="categoryId"
          reference="categories"
          label="Category"
        >
          <SelectInput
            optionText="categoryName"
            fullWidth
            validate={[required()]}
          />
        </ReferenceInput>
        <TextInput
          source="productName"
          label="Product Name"
          validate={[required(), (v) =>
            v && v.length >= 3
              ? undefined
              : "Product name must be at least 3 characters",
          ]}
          fullWidth
        />
        <TextInput
          source="description"
          label="Description"
          multiline
          rows={3}
          validate={[required(), (v) =>
            v && v.length >= 6
              ? undefined
              : "Description must be at least 6 characters",
          ]}
          fullWidth
        />
        <NumberInput
          source="quantity"
          label="Quantity"
          validate={[required(), minValue(0)]}
        />
        <NumberInput
          source="price"
          label="Price"
          validate={[required(), minValue(0)]}
        />
        <NumberInput
          source="discount"
          label="Discount (%)"
          validate={[minValue(0), maxValue(100)]}
        />
        <FormDataConsumer>
          {({ formData }) => {
            const price = Number(formData?.price ?? 0);
            const discount = Number(formData?.discount ?? 0);
            const special = price * (1 - Math.min(Math.max(discount, 0), 100) / 100);
            return (
              <div style={{ marginTop: 8, marginBottom: 8, fontWeight: 500 }}>
                Special Price (preview): {isFinite(special) ? special.toFixed(2) : "0.00"}
              </div>
            );
          }}
        </FormDataConsumer>

        {/* Image upload */}
        <div style={{ marginTop: 16 }}>
          <label>Product Image</label>
          <input type="file" accept="image/*" onChange={handleFileChange} />
          {uploadProgress > 0 && uploadProgress < 100 ? (
            <div style={{ marginTop: 8 }}>{uploadProgress}%</div>
          ) : null}
          {preview ? (
            <div style={{ marginTop: 8 }}>
              <img
                src={preview}
                alt="preview"
                style={{ maxWidth: 240, borderRadius: 4, border: "1px solid #eee" }}
              />
            </div>
          ) : null}
        </div>
      </SimpleForm>
    </Create>
  );
};
