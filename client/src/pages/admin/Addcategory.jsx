import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "../../assets/css/admin/Addcategory.css";
import Navbar from "./adminlayout/Navbar";
import Sidebar from "./adminlayout/Sidebar";

const Addcategory = () => {
  const [Title, setTitle] = useState("");
  const [Description, setDescription] = useState("");
  const [Image, setImage] = useState(null);
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files && e.target.files[0];
    setImage(file || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // if (!Title.trim()) {
    //   toast.error("Please enter title");
    //   return;
    // }
    // if (!Image) {
    //   toast.error("Please select an image");
    //   return;
    // }

    try {
      const data = new FormData();
      data.append("Title", Title);
      data.append("Description", Description);
      data.append("Image", Image); 

      const res = await axios.post("http://localhost:9999/admin/category-add", data);

      console.log("Add category response:", res.data); 
      if (res.data && res.data.Status === "Success") {
        toast.success("Category added successfully!");
        navigate("/admin/category");
      } else {
        toast.error("Failed to add category");
      }
    } catch (err) {
      console.error("Add category error:", err.response ? err.response.data : err.message);
      toast.error("Server error!");
    }
  };

  return (
    <div className="dashboard">
      <Navbar />
      <Sidebar />
      <div className="dashboard-content">
        <div className="page-content">
          <h2>Add New Category</h2>

          <form className="add-product-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Title:</label>
              <input
                type="text"
                name="Title"
                placeholder="Enter category title..."
                value={Title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Description:</label>
              <textarea
                name="Description"
                placeholder="Enter product description..."
                value={Description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Image:</label>
              <input
                type="file"
                name="Image"
                onChange={handleImageChange}
                accept="image/*"
                required
              />
            </div>

            <button type="submit" className="btn-submit">
              Add Category
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Addcategory;
