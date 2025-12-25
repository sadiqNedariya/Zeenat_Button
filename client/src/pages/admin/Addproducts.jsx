import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Navbar from "./adminlayout/Navbar";
import Sidebar from "./adminlayout/Sidebar";
import "../../assets/css/admin/Addproducts.css";


const Addproducts = () => {
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");
  const navigate = useNavigate();

  
  useEffect(() => {
    axios.get("http://localhost:9999/category").then((res) => {
      setCategories(res.data);
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = new FormData();
    form.append("Cate_id", category);
    form.append("Image", imageFile);

    const res = await axios.post(
      "http://localhost:9999/admin/products-add",
      form
    );

    toast.success("Product added!");
    navigate("/admin/products");
  };

  return (
     <div className="dashboard">
      <Navbar />
      <Sidebar />
 <div className="dashboard-content">
        <div className="page-content"></div>
      <h2>Add Product</h2>

      <form onSubmit={handleSubmit}>
        <label>Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">-- Select --</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>

        <br /><br />

        <label>Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            setImageFile(e.target.files[0]);
            setPreview(URL.createObjectURL(e.target.files[0]));
          }}
        />

        {preview && (
          <div style={{ marginTop: 10 }}>
            <img
              src={preview}
              width={120}
              height={80}
              style={{ objectFit: "cover", borderRadius: 6 }}
            />
          </div>
        )}

        <br />

        <button type="submit">Add Product</button>
      </form>
      </div>
    </div>
  );
};

export default Addproducts;
