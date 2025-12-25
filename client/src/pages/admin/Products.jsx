import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Navbar from "./adminlayout/Navbar";
import Sidebar from "./adminlayout/Sidebar";
import "../../assets/css/admin/Products.css";

const Products = () => {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:9999/products");
      setProducts(res.data || []);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:9999/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.error("Error deleting:", err);
    }
  };

  return (
    <div className="dashboard">
      <Navbar />
      <Sidebar />

      <div className="dashboard-content">
        <h1>Products</h1>

        <Link to="/admin/products/addproducts" className="btn">
          + Add Product
        </Link>

        <table border="1">
          <thead>
            <tr>
              <th>ID</th>
              <th>Category Name</th>
              <th>Image</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {products.length > 0 ? (
              products.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.title || item.category_name || "—"}</td>

                  <td>
                    {item.image ? (
                      <img
                        src={`http://localhost:9999/uploads/${item.image}`}
                        alt=""
                        width="80"
                        height="80"
                        style={{ objectFit: "cover" }}
                      />
                    ) : (
                      "No Image"
                    )}
                  </td>

                  <td> 
                        {item.createdate
                                        ? new Date(item.createdate).toLocaleString('en-IN', {
                                            day: '2-digit',
                                            month: '2-digit',
                                            year: 'numeric',
                                        })
                                        : '—'}
                  </td>

                  <td>
                    <Link
                      to={`/admin/products/updateproducts/${item.id}`}
                      className="btn-1"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDelete(item.id)}
                      className="btn-2"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No products found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Products;
