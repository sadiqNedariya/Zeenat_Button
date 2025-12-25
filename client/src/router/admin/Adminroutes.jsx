import React from "react";
import { Routes, Route } from "react-router-dom";

import Login from "../../pages/admin/Login";
import Dashboard from "../../pages/admin/Dashboard";
import Category from "../../pages/admin/Category";
import Products from "../../pages/admin/Products";
import Addproducts from "../../pages/admin/Addproducts";
import User from "../../pages/admin/User";
import Addcategory from "../../pages/admin/Addcategory";
import Updatecategory from "../../pages/admin/Updatecategory";
import Updateproducts from "../../pages/admin/Updateproducts";
import Protectedroutes from "../../pages/client/Protectedroutes";

const Adminroutes = () => {
  return (
    
      <Routes>
        <Route path="/admin/login" element={<Login />} />
        <Route element={<Protectedroutes/>}/>
        <Route path="/admin/dashboard" element={<Dashboard />} /> 
        <Route path="/admin/category" element={<Category />} />
        <Route path="/admin/products" element={<Products />} />
        <Route path="/admin/user" element={<User />} />
        <Route path="/admin/products/addproducts" element={<Addproducts />} />
        <Route path="/admin/category/addcategory" element={<Addcategory />} />
        <Route path="/admin/category/updatecategory/:id" element={<Updatecategory />} />
        <Route path="/admin/products/updateproducts/:id" element={<Updateproducts />} />
      </Routes>
    
  );
};

export default Adminroutes;
