import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../css/profile.css";
import axios from "axios"

const Dashboard = () => {
  const [bio, setBio] = useState("Full Stack Developer | MERN Stack Learner");
  const [name, setname] = useState("User")

  useEffect(() => {
    const fetchdetails = async () => {
      try {
        const email = localStorage.getItem("email");

        if (!email) return;

        const res = await axios.get(
          "http://localhost:2006/api/getname",
          {
            params: { email }
          }
        );

        setname(res.data.name);

      } catch (error) {
        console.log(error);
      }
    };

    fetchdetails();
  }, []);

  // Dummy blog data
  const blogs = [
    {
      id: 1,
      title: "How to Learn React Fast",
      status: "Published",
      views: 540,
      likes: 120,
    },
    {
      id: 2,
      title: "Understanding Node.js Basics",
      status: "Draft",
      views: 230,
      likes: 45,
    },
    {
      id: 3,
      title: "MongoDB Complete Guide",
      status: "Published",
      views: 780,
      likes: 210,
    },
  ];

  // Dummy calculations
  const totalBlogs = blogs.length;
  const totalViews = blogs.reduce((acc, blog) => acc + blog.views, 0);
  const totalLikes = blogs.reduce((acc, blog) => acc + blog.likes, 0);

  return (
    <div className="dashboard">

      {/* ===== Profile Section ===== */}
      <div className="profile-center">
        <img
          src="https://i.pravatar.cc/150?img=12"
          alt="profile"
          className="profile-img"
        />

        <h2 className="profile-name">{name}</h2>

        <div className="bio-container">
          <input
            type="text"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="bio-input"
          />
          <button className="bio-edit-btn">Edit</button>
        </div>
      </div>

      {/* ===== Dashboard Title ===== */}
      <h1 className="dashboard-title">Dashboard Overview</h1>

      {/* ===== Stats Section ===== */}
      <div className="stats-container">
        <div className="stat-card">
          <h3>Total Blogs</h3>
          <p>{totalBlogs}</p>
        </div>

        <div className="stat-card">
          <h3>Total Likes</h3>
          <p>{totalLikes}</p>
        </div>

        <div className="stat-card">
          <h3>Total Views</h3>
          <p>{totalViews}</p>
        </div>

        <div className="stat-card">
          <h3>Total Comments</h3>
          <p>34</p>
        </div>
      </div>

      {/* ===== Quick Actions ===== */}
      <div className="quick-actions">
        <h2>Quick Actions</h2>

        <div className="actions-buttons">
          <Link to="/create" className="btn primary" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Create Blog
          </Link>

          <Link to="/profile/myblogs" className="btn success">
            Manage Blogs
          </Link>

          <Link to="/profile/favoriteblogs" className="btn purple">
            Favorite Blogs
          </Link>
        </div>
      </div>

      {/* ===== Recent Blogs ===== */}
      <div className="recent-blogs">
        <h2>Recent Blogs</h2>

        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Status</th>
              <th>Views</th>
              <th>Likes</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {blogs.map((blog) => (
              <tr key={blog.id}>
                <td>{blog.title}</td>
                <td
                  className={
                    blog.status === "Published" ? "published" : "draft"
                  }
                >
                  {blog.status}
                </td>
                <td>{blog.views}</td>
                <td>{blog.likes}</td>
                <td>
                  <button className="edit-btn">Edit</button>
                  <button className="delete-btn">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Dashboard;