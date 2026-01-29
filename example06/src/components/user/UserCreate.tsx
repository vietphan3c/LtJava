import { Create, SimpleForm, TextInput, PasswordInput, required, email } from "react-admin";

export const UserCreate = () => (
  <Create title="Create User">
    <SimpleForm>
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
        type="email"
        validate={[required(), email()]}
        fullWidth
      />
      <PasswordInput
        source="password"
        label="Password"
        validate={[required(), (v) => v && v.length >= 6
          ? undefined
          : "Password must be at least 6 characters"]}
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
        validate={[required()]}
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
        validate={[required()]}
        fullWidth
      />
      <TextInput
        source="address.state"
        label="State"
        validate={[required()]}
        fullWidth
      />
      <TextInput
        source="address.country"
        label="Country"
        validate={[required()]}
        fullWidth
      />
      <TextInput
        source="address.pincode"
        label="Pincode"
        validate={[required()]}
        fullWidth
      />
    </SimpleForm>
  </Create>
);
