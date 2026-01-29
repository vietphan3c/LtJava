import {
  Admin,
  Resource,
  CustomRoutes,
} from "react-admin";
import { Route } from "react-router-dom";
import CategoryIcon from "@mui/icons-material/Category";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import PersonIcon from "@mui/icons-material/Person";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";

import { authProvider } from "./auth/authProvider";
import { dataProvider } from "./providers/dataProvider";
import { Dashboard } from "./layout/Dashboard";
import { CategoryList } from "./components/category/CategoryList";
import { CategoryCreate } from "./components/category/CategoryCreate";
import { CategoryEdit } from "./components/category/CategoryEdit";
import { ProductList } from "./components/product/ProductList";
import { ProductCreate } from "./components/product/ProductCreate";
import { ProductEdit } from "./components/product/ProductEdit";
import { UserList } from "./components/user/UserList";
import { UserCreate } from "./components/user/UserCreate";
import { UserEdit } from "./components/user/UserEdit";
import { Layout } from "./layout/Layout";
import ProductImageUpdate from "./components/ProductImageUpdate";
import { CartList, CartShow } from "./components/Cart";
import { OrderList } from "./components/order/OrderList";
import { OrderShow } from "./components/order/OrderShow";

export const App = () => (
  <Admin
    authProvider={authProvider}
    layout={Layout}
    dataProvider={dataProvider}
    dashboard={Dashboard}
  >
    <CustomRoutes>
      <Route
        path="/products/:id/update-image"
        element={<ProductImageUpdate />}
      />
    </CustomRoutes>
    <Resource
      name="categories"
      list={CategoryList}
      create={CategoryCreate}
      edit={CategoryEdit}
      icon={CategoryIcon}
    />
    <Resource
      name="products"
      list={ProductList}
      create={ProductCreate}
      edit={ProductEdit}
      icon={Inventory2Icon}
    />
    <Resource
      name="users"
      list={UserList}
      create={UserCreate}
      edit={UserEdit}
      icon={PersonIcon}
    />
    <Resource
      name="carts"
      list={CartList}
      show={CartShow}
      icon={ShoppingCartIcon}
    />
    <Resource
      name="orders"
      list={OrderList}
      show={OrderShow}
      icon={ReceiptLongIcon}
    />
  </Admin>
);
