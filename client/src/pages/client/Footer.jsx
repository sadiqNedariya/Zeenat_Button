import React from "react";
import { NavLink } from "react-router-dom";
import "../../assets/css/client/Footer.css";

const Footer = () => {
  return (
    <>
      <div className="footer">
    <div className="footer-container_1">
      <div className="footer_content">
        <div className="img">
            <img
            src="https://zeenatbutton.in/wp-content/uploads/2025/09/zeenat-button-logo.png"
            alt="Zeenat Button Logo"
          />
        </div>
        <div className="footer_header">
            <h2>Zeenat Button</h2>
            <h3>Premium Button Manufacturer & Supplier</h3>
        </div>
      </div>
      <div className="text_inner">
        <p>
            Providing top-quality buttons for garments, kurtis, sherwanis, and
            designer wear with a focus on quality, durability, and style.
          </p>
      </div>
    </div>
    <div className="footer-container_2">
       <div className="footer-middle">
          <h2>Quick Links</h2>

          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About Us</NavLink>
          <NavLink to="/product">Our Products</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>
    </div>
    <div className="footer-container_3">
       <div className="footer-right">
          <h2>Contact Info</h2>

          <p>
            📍 GR Floor, Shop No.58 Milkat No.B/142/58, Alif Plaza, Kanodar
            Highway, At-Kanodar, Banaskantha, Badarpura, Kanodar-385520,
            Gujarat, India Banaskantha, Gujarat, 385520.
          </p>

          <p>📞 +91 99604 50823</p>
          <p>📧 info@zeenatbutton.com</p>
        </div>
    </div>
</div>
 <div className="footer-bottom">
        © 2025 Zeenat Button. All Rights Reserved. Designed by{" "}
        <a
          href="https://valudas.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Valudas Tech Park.
        </a>
      </div>
    </>
  );
};

export default Footer;

