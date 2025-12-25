import React from "react";
import { Routes, Route } from "react-router-dom";
import Contact from "../../Pages/client/Contact";
import Product from "../../pages/client/Product";
import Home from "../../pages/client/Home";
import About from "../../pages/client/About";
import Viewproduct from "../../pages/client/Viewproduct";
import Footer from "../../Pages/client/Footer";
import Header from "../../Pages/client/Header";

const Clientroutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/header" element={<Header />} />
      <Route path="/footer" element={<Footer />} />
      <Route path="/product" element={<Product />} />
      <Route path="/viewproduct/:id" element={<Viewproduct />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
};

export default Clientroutes;
