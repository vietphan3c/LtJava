import React from "react";
import {
  List,
  useNotify,
  useRefresh,
  useRecordContext,
  ReferenceField,
  TextField,
  Show,
  SimpleShowLayout,
  NumberField,
  ArrayField,
  Datagrid,
  RowClickFunction,
  useRedirect,
} from "react-admin";
import PDFButton from "../components/PDFButton";
import { buildImageUrl } from "../utils/image";

const CustomImageField = ({ source }: { source: string; label?: string }) => {
  const record = useRecordContext();
  if (!record) return <span>No Image</span>;
  const raw = (record as any)[source];
  const src = buildImageUrl(raw);
  if (!src) return <span>No Image</span>;
  return <img src={src} alt={(record as any).productName} style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8 }} />;
};

const CustomPDFButton = () => {
  const record = useRecordContext();

  if (!record) {
    return <span>Loading...</span>;
  }

  if (!record.id) {
    return <span>No cart ID</span>;
  }

  return <PDFButton />;
};

export const CartList = () => {
  const handleRowClick: RowClickFunction = (id, _resource, record) => {
    if (id && record) {
      localStorage.setItem("globalCartId", String(id));
      const email = (record as any).email;
      if (email) localStorage.setItem("globalEmailCart", email);
      return "show";
    }
    return false;
  };

  return (
    <List>
      <Datagrid rowClick={handleRowClick}>
        <TextField source="cart.cartId" label="Cart ID" />
        <TextField source="cart.totalPrice" label="Total Price" />
        <TextField source="email" label="Email" />
      </Datagrid>
    </List>
  );
};

export const CartShow = () => {
  const notify = useNotify();
  const refresh = useRefresh();
  const redirect = useRedirect();

  const onError = (error: { message: string }) => {
    notify(`Could not load cart: ${error.message}`, { type: "error" });
    redirect("/carts");
    refresh();
  };

  const email = localStorage.getItem("globalEmailCart");
  if (!email) {
    return <span>Error: Email is required</span>;
  }

  return (
    <Show
      queryOptions={{
        meta: { email },
        onError,
      }}
    >
      <SimpleShowLayout>
        <CustomPDFButton />
        <TextField source="id" label="Cart ID" />
        <NumberField source="totalPrice" label="Total Price" />
        <ArrayField source="products" label="Products">
          <Datagrid>
            <TextField source="id" label="Product ID" />
            <TextField source="productName" label="Product Name" />
            <CustomImageField source="image" />
            <TextField source="description" label="Description" />
            <NumberField source="quantity" label="Quantity" />
            <NumberField source="price" label="Price" />
            <NumberField source="discount" label="Discount" />
            <NumberField source="specialPrice" label="Special Price" />
            <ReferenceField
              source="category.categoryId"
              reference="categories"
              label="Category"
            >
              <TextField source="categoryName" />
            </ReferenceField>
          </Datagrid>
        </ArrayField>
      </SimpleShowLayout>
    </Show>
  );
};
