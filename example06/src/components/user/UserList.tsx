// src/users/UserList.jsx
import {
  List,
  Datagrid,
  TextField,
  EmailField,
  EditButton,
  DeleteButton,
  TextInput,
} from "react-admin";

const userFilters = [
  <TextInput source="search" label="Search (name or email)" alwaysOn />,
];

export const UserList = () => (
  <List filters={userFilters} title="User Management">
    <Datagrid rowClick={false}>
      <TextField source="userId" label="ID" />
      <EmailField source="email" label="Email" />
      <TextField source="firstName" label="First Name" />
      <TextField source="lastName" label="Last Name" />
      <TextField source="mobileNumber" label="Mobile Number" />
      <EditButton />
      <DeleteButton />
    </Datagrid>
  </List>
);
