import React, { useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { House, ChartBarStacked, ShoppingCart, User, LogOut } from "lucide-react";
import "../../../assets/css/admin/Sidebar.css";

const Sidebar = () => {
 const navigate = useNavigate();
  useEffect(() => {
    const isAuth = localStorage.getItem("isAuth");
    if (!isAuth) {
      navigate("/admin/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isAuth"); 
    navigate("/admin/login");
  };

  return (
    <aside className="sidebar">
      <h2 className="sidebar-logo">Admin Panel</h2>
      <nav className="sidebar-links">
        <NavLink to="/admin/dashboard" className="sidebar-link">
          <House /> Dashboard
        </NavLink>
        <NavLink to="/admin/category" className="sidebar-link">
          <ChartBarStacked /> Category
        </NavLink>
        <NavLink to="/admin/products" className="sidebar-link">
          <ShoppingCart /> Products
        </NavLink>
        <NavLink to="/admin/user" className="sidebar-link">
          <User /> user
        </NavLink>
        <button onClick={handleLogout} className="logout-btn">
          <LogOut /> Logout
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;
