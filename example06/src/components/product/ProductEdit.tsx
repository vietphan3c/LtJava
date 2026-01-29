import {
  Edit,
  SimpleForm,
  TextInput,
  NumberInput,
  ReferenceInput,
  SelectInput,
  required,
  minValue,
  maxValue,
  FormDataConsumer,
} from "react-admin";
import { useRedirect, useRecordContext, Button } from "react-admin";
import EditIcon from "@mui/icons-material/Edit";

const UpdateImageButton = () => {
  const record = useRecordContext();
  const redirect = useRedirect();
  if (!record) return null;
  return (
    <Button
      label="Update Image"
      onClick={() => redirect(`/products/${record.productId}/update-image`)}
    >
      <EditIcon />
    </Button>
  );
};

export const ProductEdit = () => (
  <Edit
    title="Edit Product"
    transform={(values: any) => {
      const price = Number(values?.price ?? 0);
      const discount = Number(values?.discount ?? 0);
      const special = price * (1 - Math.min(Math.max(discount, 0), 100) / 100);
      return { ...values, specialPrice: isFinite(special) ? Number(special.toFixed(2)) : 0 };
    }}
  >
    <SimpleForm>
      <UpdateImageButton />
      <TextInput source="productId" disabled label="Product ID" />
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
        source="image"
        label="Image File Name"
        disabled
        fullWidth
      />
      <TextInput
        source="description"
        label="Description"
        multiline
        rows={3}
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
      <NumberInput
        source="specialPrice"
        label="Special Price"
        disabled
      />
    </SimpleForm>
  </Edit>
);
