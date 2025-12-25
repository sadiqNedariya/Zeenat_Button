import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';
import "../../assets/css/admin/Login.css";

const Login = () => {
  const [username, setUsername] = useState("");   
  const [password, setPassword] = useState("");   
  const [error, setError] = useState("");         
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post("http://localhost:9999/adminlogin", { username, password })  
      .then(res => {
        if (res.data.success) {
          setError("");
          localStorage.setItem("isAuth", "true"); 
          toast.success("Login Successfull")
          localStorage.setItem("isAuth", "true"); 
          navigate("/admin/products");
        } else {
          setError("Invalid username or password");
          toast.error("Not Successfull")
        }
      })
      .catch(err => {
        console.error(err);
        setError("Server error, please try again");
      });
  };

  return (
    <div className="login-container">
      <h2>Admin Login</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <div className="form-group">
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn-login">Login</button>
      </form>

      {error && <p className="error-msg">{error}</p>}
    </div>
  );
};

export default Login;
