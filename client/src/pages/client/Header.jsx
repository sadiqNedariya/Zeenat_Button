import React from "react";
import { NavLink } from "react-router-dom";
import "../../assets/css/client/Header.css";

const Header = () => {
  return (
    <>
      <div className="top-bar">
        <div className="top">
          <p>
            <strong>Zeenat Button</strong> – Adding Elegance to Every Garment | Call:
            (+91) 99604 50823 | Email: info.zeenatbutton@gmail.com
          </p>
        </div>
      </div>

      <header>
        <NavLink to="/">
          <img
            src="https://zeenatbutton.in/wp-content/uploads/2025/10/zeenat-button-logo.webp"
            alt="Logo"
          />
        </NavLink>

        <nav>
          <NavLink to="/"><span>Home</span></NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/product">Product</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        <button className="catalog-btn">Download Catalog</button>
      </header>

    </>
  );
};

export default Header;
