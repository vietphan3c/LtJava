import { Show, SimpleShowLayout, TextField, EmailField } from "react-admin";

export const UserShow = () => (
  <Show title="User Information">
    <SimpleShowLayout>
      <TextField source="userId" label="ID" />
      <TextField source="firstName" label="First Name" />
      <TextField source="lastName" label="Last Name" />
      <EmailField source="email" label="Email" />
      <TextField source="mobileNumber" label="Mobile Number" />
      <TextField source="roles[0].roleName" label="Role" />

      {/* Address information */}
      <TextField source="address.street" label="Street" />
      <TextField source="address.buildingName" label="Building Name" />
      <TextField source="address.city" label="City" />
      <TextField source="address.state" label="State" />
      <TextField source="address.country" label="Country" />
      <TextField source="address.pincode" label="Pincode" />
    </SimpleShowLayout>
  </Show>
);
