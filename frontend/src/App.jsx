// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

import About from "./components/About";
import AddFood from "./pages/AddFood";
import Contact from "./components/Contact";
import Home from "./components/Home";

import Footer from "./components/Footer";
import ViewFood from "./pages/ViewFood";
import { BrowserRouter } from "react-router-dom";
import { Routes } from "react-router-dom";
import { Route, useLocation } from "react-router-dom";
import PrivateRoute from "./utils/PrivateRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddCategory from "./pages/AddCategory";
import AdminRoute from "./utils/AdminRoute";
import VendorRoute from "./utils/VendorRoute";

import AddRestro from "./pages/AddRestro";
import FoodDetails from "./pages/FoodDetails";
import EditFood from "./pages/EditFood";
import Chatbot from "./components/ChatBot";

import CategoriesPage from "./pages/CategoriesPage";
import ViewFoodByCategory from "./pages/ViewFoodByCategory";
import Restaurants from "./pages/Restaurants";
import RestroMenu from "./pages/RestroMenu";
import DynamicNavbar from "./components/DynamicNavBar";
import Admin from "./pages/admin";
import AdminCategories from "./pages/AdminCategories";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checout";
import MyOrders from "./pages/MyOrders";
import Vendor from "./pages/Vendor";
import Driver from "./pages/Driver";
import DriverRoute from "./utils/DriverRoute";
import NewDriverOrder from "./pages/DriverNewOrders";
import VendorNewOrders from "./pages/VendorNewOrders";
import DriverOrders from "./pages/DriverOrders";
import VendorOrderHistory from "./pages/VendorOrderHistory";
import RestroListing from "./pages/RestroListing";



function Layout() {
  const location = useLocation();

  const hideLayoutRoutes = [
    "/login",
    "/register",
    "/forgot-password",
  ];

  return (
    <>
      {!hideLayoutRoutes.includes(location.pathname) && (
        <DynamicNavbar />
        // <GuestNavBar />
      )}

      <Routes>
        {/* Tumhare saare routes */}
        <Route path='/login' element={<Login />}></Route>
        <Route path='/register' element={<Register />}></Route>
        <Route path='/' element={<Home />}></Route>
        <Route path='/home' element={<Home />}></Route>
        <Route path='/about' element={<About />}></Route>
        <Route path='/contact' element={<Contact />}></Route>
        <Route path='/chatBot' element={<Chatbot />}></Route>
        <Route path='/categories' element={<CategoriesPage />}></Route>
        <Route path="/category/:id" element={<ViewFoodByCategory />}></Route>
        <Route path="/restaurants" element={<Restaurants />}></Route>
        <Route path="/restaurant/:id/menu" element={<RestroMenu />}></Route>
        <Route path='/viewFood' element={<ViewFood />}></Route>
        <Route path='/food/:id' element={<FoodDetails />}></Route>
        <Route element={<PrivateRoute />}>

          <Route path='/editFood/:id' element={<EditFood />}></Route>
          <Route path="/cart" element={<Cart />}></Route>
          <Route path="/checkout" element={<Checkout />}></Route>
          <Route path="/myOrders" element={<MyOrders />}></Route>
          <Route path="/driver" element={<Driver />}></Route>
          <Route element={<AdminRoute />}>
            <Route path='/addCategory' element={<AddCategory />}></Route>
            <Route path="/addRestro" element={<AddRestro />}></Route>
            <Route path="/restroList" element={<RestroListing />}></Route>

            <Route path="/admin" element={<Admin />}></Route>
            <Route path="/adminCategories" element={<AdminCategories />}></Route>
          </Route>
          <Route element={<VendorRoute />}>
            <Route path='/addFood' element={<AddFood />}></Route>
            <Route path='/vendor' element={<Vendor />}></Route>
            <Route path='/vendorNewOrders' element={<VendorNewOrders />}></Route>
            <Route path="/vendorOrderHistory" element={<VendorOrderHistory />}></Route>
          </Route>
          <Route element={<DriverRoute />}>
            <Route path="/driver" element={<Driver />}></Route>
            <Route path="/driverNewOrders" element={<NewDriverOrder />}></Route>
            <Route path="/driverOrders" element={<DriverOrders />}></Route>
          </Route>
        </Route>
      </Routes>

      {!hideLayoutRoutes.includes(location.pathname) && (
        <Footer />
      )}
    </>
  );
}


const App = () => {


  return <>
    <BrowserRouter>
      <Layout />
    </BrowserRouter>




  </>
}
export default App;