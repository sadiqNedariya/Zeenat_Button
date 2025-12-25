import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "./Header";
import { useParams } from "react-router-dom";
import "../../assets/css/client/Viewproducts.css";
import Footer from "./Footer";


function Viewproduct() {
  const [item, setItem] = useState(null);
  const { id } = useParams();

  console.log("route id:", id);

  useEffect(() => {
    if (!id) return;
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const res = await axios.get(`http://localhost:9999/veiwproduct/${id}`);
      console.log("product response:", res.data);
      setItem(res.data);
    } catch (error) {
      console.error("fetchProduct error:", error);
    }
  };

  if (item === null) {
    return <h2 className="loading-text">Loading...</h2>;
  }

  return (
    <div>
      <Header />
      <div className="header-line">
        <a href="/">Home /</a> <a href="/product"> Zeenat Buttons /</a>
        <a href="/category"> Snap Button / </a>
        {item.title}
      </div>

      <main className="Main-container">
        <div className="card-container">
          <div className="left-div">
            <img
              src={`http://localhost:9999/Uploads/${item.image}`}
              alt={item.title}
              className="product-image"
            />
          </div>

          <div className="right-div">
            <h2 className="product-title">{item.title || "No Title"}</h2>
            <p className="product-des">{item.description}</p>
          </div>
        </div>
      </main>
      <div>
        <Footer/>
      </div>
    </div>
  );
}

export default Viewproduct;
