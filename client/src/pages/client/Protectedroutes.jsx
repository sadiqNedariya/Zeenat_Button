import React from "react";
import { Outlet, Navigate } from "react-router-dom";

const Protectedroutes = () => {
  const isAuth = localStorage.getItem("isAuth") === "true";
  console.log(isAuth);

  return isAuth ? <Outlet /> : <Navigate to="/admin/login" />;
};

export default Protectedroutes;
