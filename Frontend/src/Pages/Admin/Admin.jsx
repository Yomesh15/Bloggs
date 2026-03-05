import React, { useState } from "react";
import "../../css/admin.css"
import AdminSidebar from "../../Components/AdminSidebar";
import AdminDashboard from "../../Components/AdminDashboard";
import AdminBlogs from "../../Components/AdminBlogs";

const Admin = () => {
  const [active, setActive] = useState("dashboard");
  
  return (
    <div className="admin-container">
      <AdminSidebar active={active} setActive={setActive} />

      <div className="admin-content">
        {active === "dashboard" && <AdminDashboard />}
        {active === "blogs" && <AdminBlogs />}
      </div>
    </div>
  );
};

export default Admin;