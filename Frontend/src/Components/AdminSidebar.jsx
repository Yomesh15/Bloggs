import React from "react";

const AdminSidebar = ({ active, setActive }) => {
  return (
    <div className="sidebar">
      <h2 className="logo">Admin Panel</h2>

      <ul>
        <li
          className={active === "dashboard" ? "active" : ""}
          onClick={() => setActive("dashboard")}
        >
          Dashboard
        </li>

        <li
          className={active === "blogs" ? "active" : ""}
          onClick={() => setActive("blogs")}
        >
          Manage Blogs
        </li>
      </ul>
    </div>
  );
};

export default AdminSidebar;