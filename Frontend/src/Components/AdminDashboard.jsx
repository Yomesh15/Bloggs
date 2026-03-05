import React from "react";

const AdminDashboard = () => {
  return (
    <div>
      <h1>Dashboard</h1>

      <div className="dashboard-cards">
        <div className="card">
          <h3>Total Blogs</h3>
          <p>24</p>
        </div>

        <div className="card">
          <h3>Total Users</h3>
          <p>10</p>
        </div>

        <div className="card">
          <h3>Pending Blogs</h3>
          <p>3</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;