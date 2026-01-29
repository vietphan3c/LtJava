import {
  List,
  Datagrid,
  TextField,
  NumberField,
  EditButton,
  DeleteButton,
  TextInput,
  ReferenceArrayInput,
  SelectArrayInput,
  useRecordContext,
  FunctionField,
  useGetList,
} from "react-admin";
import { buildImageUrl } from "../../utils/image";
import { Link as RouterLink } from "react-router-dom";

const CustomImageField = ({ source }: { source: string }) => {
  const record = useRecordContext();
  if (!record) return <span>No Image</span>;
  const raw = (record as any)[source];
  const src = buildImageUrl(raw);
  if (!src) return <span>No Image</span>;
  return (
    <RouterLink to={`/products/${(record as any).productId}/update-image`}>
      <img
        src={src}
        alt={(record as any).productName}
        style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8 }}
        onError={(e) => {
          // hide broken image
          (e.currentTarget as HTMLImageElement).style.display = 'none';
        }}
      />
      {(!raw || !src) ? <span>No Image</span> : null}
    </RouterLink>
  );
};

const CategoryNameField = () => {
  const record = useRecordContext();
  const { data } = useGetList(
    "categories",
    {
      pagination: { page: 1, perPage: 1000 },
      sort: { field: "categoryId", order: "ASC" },
      filter: {},
    },
  );

  const embedded = (record as any)?.category?.categoryName ?? (record as any)?.categoryName;
  if (embedded) return <span>{embedded}</span>;

  const cid = (record as any)?.categoryId ?? (record as any)?.category?.categoryId;
  if (!cid || !Array.isArray(data)) return <span></span>;
  const found = (data as any[]).find(
    (c) => c?.categoryId === cid || c?.id === cid,
  );
  return <span>{found?.categoryName ?? ""}</span>;
};

const productFilters = [
  <TextInput source="search" label="Search" alwaysOn resettable />,
  <ReferenceArrayInput
    source="categoryId"
    reference="categories"
    label="Category"
    perPage={1000}
  >
    <SelectArrayInput optionText="categoryName" />
  </ReferenceArrayInput>,
];

export const ProductList = () => (
  <List filters={productFilters}>
    <Datagrid rowClick={false}>
      <TextField source="productId" label="Product ID" />
      <TextField source="productName" label="Product Name" />
      <FunctionField label="Category Name" render={() => <CategoryNameField />} />
      <CustomImageField source="image" />
      <TextField
        source="description"
        label="Description"
        sx={{
          maxWidth: 280,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          display: 'inline-block',
        }}
      />
      <NumberField source="quantity" />
      <NumberField source="price" />
      <NumberField source="discount" />
      <NumberField source="specialPrice" />
      <EditButton />
      <DeleteButton />
    </Datagrid>
  </List>
);
