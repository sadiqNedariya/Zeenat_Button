import React, { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import "../../assets/css/client/Product.css";
import { NavLink } from "react-router-dom";
import axios from "axios";

const Product = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    axios
      .get("http://localhost:9999/client/category")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Fetch categories error:", err));
  };

  return (
    <div>
      <Header />

      <div className="main-section">
        <div className="section">
          <h2>Our Products</h2>
          <h3>Style with Zeenat Buttons</h3>
          <p>
            At Zeenat Button, we provide reliable garment accessories that
            combine functionality with style — helping your designs last longer
            and look better.
          </p>
        </div>
      </div>

      <div className="section-path">
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/product">Zeenat Buttons</NavLink>
          <NavLink to="/">Snap Button</NavLink>
          <NavLink to="/">12mm diamond snap button</NavLink>
        </nav>
      </div>

      <div className="catalog-container">
        <div className="catalog-grid">
          {products.length > 0 ? (
            products.map((item) => (
              <NavLink
                to={`/viewproduct/${item.id}`}
                key={item.id}
                className="catalog-card"
              >
                <div>
                  <img
                    src={`http://localhost:9999/Uploads/${item.image}`}
                    alt={item.title}
                    className="product-img"
                  />
                  <p className="product-desc">{item.title}</p>
                </div>
              </NavLink>
            ))
          ) : (
            <p className="no-products">No products found</p>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Product;
