import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "./adminlayout/Navbar";
import Sidebar from "./adminlayout/Sidebar";
import "../../assets/css/admin/Upadteproducts.css";
import { toast } from "react-toastify";

const Updateproducts = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");
  const [preview, setPreview] = useState("");
  const [imageFile, setImageFile] = useState(null);


  useEffect(() => {
    const load = async () => {
      const cat = await axios.get("http://localhost:9999/category");
      setCategories(cat.data);

      const prod = await axios.get(
        `http://localhost:9999/updateproducts/${id}`
      );
      setCategory(prod.data.cate_id);
      setPreview(`http://localhost:9999/uploads/${prod.data.image}`);
    };
    load();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData();
    form.append("category", category);
    if (imageFile) form.append("image", imageFile);

    const res = await axios.put(
      `http://localhost:9999/updateproducts/${id}`,
      form
    );

    toast(res.data.message);
    navigate("/admin/products");
  };

  return (
    <div className="dashboard">
      <Navbar />
      <Sidebar />
      <div className="dashboard-content">
        <div className="page-content">
          <h2>Update Product</h2>
          <form onSubmit={handleSubmit}>
            <label>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">-- Select --</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>

            <br />
            <br />

            <label>Image</label>
            <input
              type="file"
              onChange={(e) => {
                setImageFile(e.target.files[0]);
                setPreview(URL.createObjectURL(e.target.files[0]));
              }}
            />

            {preview && (
              <div>
                <img
                  src={preview}
                  width="120"
                  height="120"
                  style={{ objectFit: "cover" }}
                />
              </div>
            )}

            <button type="submit">Update</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Updateproducts;
