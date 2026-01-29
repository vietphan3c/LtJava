import {
  List,
  Datagrid,
  TextField,
  EmailField,
  EditButton,
  DeleteButton,
  Create,
  Edit,
  SimpleForm,
  TextInput,
  NumberInput,
} from "react-admin";

const userFilters = [
  <TextInput source="search" label="Search (name or email)" alwaysOn />,
];

// 🧾 Danh sách người dùng
export const UserList = () => (
  <List filters={userFilters} title="User Management">
    <Datagrid rowClick={false}>
      <TextField source="userId" label="ID" />
      <EmailField source="email" label="Email" />
      <TextField source="firstName" label="First Name" />
      <TextField source="lastName" label="Last Name" />
      <TextField source="mobileNumber" label="Mobile Number" />
      <TextField source="address.city" label="City" />
      <TextField source="address.country" label="Country" />
      <TextField source="roles" label="Roles" />
      <EditButton />
      <DeleteButton />
    </Datagrid>
  </List>
);

// ➕ Tạo người dùng mới
export const UserCreate = () => (
  <Create title="Create User">
    <SimpleForm>
      <TextInput source="firstName" label="First Name" />
      <TextInput source="lastName" label="Last Name" />
      <TextInput source="email" label="Email" />
      <TextInput source="password" label="Password" type="password" />
      <TextInput source="mobileNumber" label="Mobile Number" />
      
      {/* Address Fields */}
      <TextInput source="address.street" label="Street" />
      <TextInput source="address.buildingName" label="Building Name" />
      <TextInput source="address.city" label="City" />
      <TextInput source="address.state" label="State" />
      <TextInput source="address.country" label="Country" />
      <TextInput source="address.pincode" label="Pincode" />
    </SimpleForm>
  </Create>
);

// ✏️ Chỉnh sửa người dùng
export const UserEdit = () => (
  <Edit title="Edit User">
    <SimpleForm>
      <TextInput source="userId" disabled label="User ID" />
      <TextInput source="firstName" label="First Name" />
      <TextInput source="lastName" label="Last Name" />
      <TextInput source="email" label="Email" disabled />
      <TextInput source="mobileNumber" label="Mobile Number" />
      <TextInput source="password" label="Password (bcrypt)" disabled />
    </SimpleForm>
  </Edit>
);
