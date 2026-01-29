import { Edit, SimpleForm, TextInput, required } from "react-admin";

export const UserEdit = () => (
  <Edit title="Edit User">
    <SimpleForm>
      <TextInput source="userId" disabled label="User ID" />
      <TextInput
        source="firstName"
        label="First Name"
        validate={[required()]}
        fullWidth
      />
      <TextInput
        source="lastName"
        label="Last Name"
        validate={[required()]}
        fullWidth
      />
      <TextInput
        source="email"
        label="Email"
        disabled
        fullWidth
      />
      <TextInput
        source="mobileNumber"
        label="Mobile Number"
        fullWidth
      />

      {/* Address fields */}
      <TextInput
        source="address.street"
        label="Street"
        fullWidth
      />
      <TextInput
        source="address.buildingName"
        label="Building Name"
        fullWidth
      />
      <TextInput
        source="address.city"
        label="City"
        fullWidth
      />
      <TextInput
        source="address.state"
        label="State"
        fullWidth
      />
      <TextInput
        source="address.country"
        label="Country"
        fullWidth
      />
      <TextInput
        source="address.pincode"
        label="Pincode"
        fullWidth
      />
    </SimpleForm>
  </Edit>
);
