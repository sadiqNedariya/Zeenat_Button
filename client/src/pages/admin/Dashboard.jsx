import React from "react";
import Navbar from "./adminlayout/Navbar";
import Sidebar from "./adminlayout/Sidebar";
import "../../assets/css/admin/Dashboard.css"

const Dashboard = () => {
  return (
    <div className="dashboard">
      <Navbar />
      <Sidebar/>
      <div className="dashboard-content">
        <h1>Dashboard</h1>
      </div>
    </div>
  );
};

export default Dashboard;
