import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./Home";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import Profile from "../pages/Profile";
import Cart from "../pages/Cart";
import Search from "../pages/Search";
import Checkout from "../pages/Checkout";
import ProductListByCategory from "../pages/home/ProductListByCategory";
import Category from "../pages/home/Category";
import ProductDetail from "../pages/ProductDetail";
import ProductNew from "../pages/home/ProductNew";
import Success from "../pages/Success";
import Orders from "../pages/Orders";
import About from "../pages/About";
import Product from "../pages/home/Product";
import Contact from "../pages/Contact";

const Main = () => (
    <main>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/cart/:email/:cartId" element={<Cart />} />
            <Route path="/productnew" element={<ProductNew />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/product" element={<Product />} />

            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/success" element={<Success />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/category" element={<Category />} />
            <Route path="/category/:categoryId/:categoryName" element={<ProductListByCategory />} />

        </Routes>
    </main>

);
export default Main;