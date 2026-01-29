import { Edit, SimpleForm, TextInput, required } from "react-admin";

export const CategoryEdit = () => (
  <Edit title="Edit Category">
    <SimpleForm>
      <TextInput source="categoryId" label="Category ID" disabled />
      <TextInput
        source="categoryName"
        label="Category Name"
        validate={[required(), (v) =>
          v && v.length >= 3
            ? undefined
            : "Category name must be at least 3 characters",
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
    </SimpleForm>
  </Edit>
);
