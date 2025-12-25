import React from "react";
import "../../../assets/css/admin/Navbar.css";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-logo">
        <img
          src="https://zeenatbutton.in/wp-content/uploads/2025/10/zeenat-button-logo.webp"
          alt="Logo"
        />
        <h3>Zeenat Button</h3>
      </div>

      <nav className="navbar-links">
        <a href="/admin/login">Login</a>
      </nav>
    </header>
  );
};

export default Navbar;
