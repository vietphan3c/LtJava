import { List, Datagrid, TextField, RowClickFunction } from "react-admin";

export const OrderList = () => {
  const handleRowClick: RowClickFunction = (id, _resource, record) => {
    if (id) localStorage.setItem("globalOrderId", String(id));
    const email = (record as any)?.email ?? (record as any)?.user?.email;
    if (email) localStorage.setItem("globalEmailOrder", String(email));
    return "show";
  };

  return (
    <List>
      <Datagrid rowClick={handleRowClick}>
        <TextField source="orderId" label="Order ID" />
        <TextField source="totalPrice" label="Total Price" />
        <TextField source="email" label="Email" />
      </Datagrid>
    </List>
  );
};
