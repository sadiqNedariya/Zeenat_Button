import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./adminlayout/Navbar";
import Sidebar from "./adminlayout/Sidebar";
import "../../assets/css/admin/Category.css";
import { Link } from "react-router-dom";
import { PenLine, Trash } from "lucide-react";

const Category = () => {
  const [product, setProduct] = useState([]);
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = () => {
    axios
      .get("http://localhost:9999/category")
      .then((res) => setProduct(res.data))
      .catch((err) => console.log("Fetch error:", err));
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure to delete this item?")) {
      axios
        .delete(`http://localhost:9999/category/${id}`)
        .then(() => {
          setProduct(product.filter((item) => item.id !== id));
          toast.success("Item delete successfully!");
        })
        .catch((err) => console.log(err));
    }
  };

  const updatestatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:9999/categorystatus/${id}`, { status });
      fetchCategories();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="dashboard">
      <Navbar />
      <Sidebar />
      <div className="dashboard-content">
        <div className="header-container">
          <h1>Category</h1>
          <Link to="/admin/category/addcategory" className="btn">
            + Add Category
          </Link>
        </div>

        <table
          border="1"
          cellPadding="8"
          style={{ width: "100%", textAlign: "center" }}
        >
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Image</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {product.length > 0 ? (
              product.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.title}</td>
                  <td>
                    {item.image ? (
                      <img
                        src={`http://localhost:9999/Uploads/${item.image}`}
                        alt={item.title}
                        style={{
                          width: 100,
                          height: 60,
                          objectFit: "cover",
                          borderRadius: 6,
                        }}
                      />
                    ) : (
                      "—"
                    )}
                  </td>
                  <td>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={item.status === 1}
                      onChange={() => updatestatus(item.id, item.status === 1 ? 0 : 1)}
                      />
                      <span className="slider round"></span>
                    </label>
                  </td>

                  <td>
                    <Link
                      to={`/admin/category/updatecategory/${item.id}`}
                      className="btn-1"
                    >
                      Edit
                    </Link>
                    <button
                      className="btn-2"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                    {/* <PenLine />
                     <Trash /> */}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No Category found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Category;
