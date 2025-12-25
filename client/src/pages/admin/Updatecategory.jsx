import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "./adminlayout/Navbar";
import Sidebar from "./adminlayout/Sidebar";
import "../../assets/css/admin/Updatecategory.css";


function Updatecategory() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [Title, setTitle] = useState("");
  const [Description, setDescription] = useState("");
  const [OldImage, setOldImage] = useState("");
  const [ImageFile, setImageFile] = useState(null);
  const [previewSrc, setPreviewSrc] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:9999/categorybyid/${id}`)
      .then((res) => {
        console.log("categorybyid response:", res.data);
        const data = Array.isArray(res.data) ? res.data[0] || {} : res.data || {};

        const title = data.Title ?? data.title ?? "";
        const desc = data.Description ?? data.description ?? "";
        const img = data.Image ?? data.image ?? "";

        setTitle(title);
        setDescription(desc);
        setOldImage(img);

        if (img) {
          setPreviewSrc(`http://localhost:9999/Uploads/${img}`);
        } else {
          setPreviewSrc(null);
        }
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        toast.error("Failed to load category");
      });
  }, [id]);

  const handleImageChange = (e) => {
    const file = e.target.files[0] || null;
    if (previewSrc && previewSrc.startsWith("blob:")) {
      URL.revokeObjectURL(previewSrc);
    }

    if (!file) {
      setImageFile(null);
      if (OldImage) {
        setPreviewSrc(`http://localhost:9999/Uploads/${OldImage}`);
      } else {
        setPreviewSrc(null);
      }
      return;
    }

    setImageFile(file);
    const objectUrl = URL.createObjectURL(file);
    setPreviewSrc(objectUrl);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("Title", Title);
    formData.append("Description", Description);

    if (ImageFile) {
      formData.append("Image", ImageFile);
    } else {
      formData.append("ExistingImage", OldImage || "");
    }

    try {
      const res = await axios.put(
        `http://localhost:9999/updatecategory/${id}`,
        formData
      );
      console.log("update response:", res.data);
      if (res.data && (res.data.Status === "Success" || res.data.message)) {
        toast.success("Category updated");
        navigate("/admin/category");
      } else {
        toast.error("Update failed");
      }
    } catch (err) {
      console.error("Update error:", err.response ? err.response.data : err.message);
      toast.error("Server error");
    }
  };

  return (
    <div className="dashboard">
      <Navbar />
      <Sidebar />
      <div className="dashboard-content">
        <h2>Update Category</h2>

        <form onSubmit={handleSubmit}>
          <div>
            <label>Title</label>
            <br />
            <input
              type="text"
              value={Title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Description</label>
            <br />
            <textarea
              value={Description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div>
            <label>Choose New Image (optional)</label>
            <br />
            <input type="file" accept="image/*" onChange={handleImageChange} />
          </div>

          <div>
            <label>Image Preview</label>
            <br />
            {previewSrc ? (
              <img
                src={previewSrc}
                alt="preview"
              />
            ) : (
              <div>No image</div>
            )}
          </div>

          <button type="submit">
            Update Category
          </button>
        </form>
      </div>
    </div>
  );
}

export default Updatecategory;
