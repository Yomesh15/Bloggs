import React, { useMemo, useState } from "react";
import { blogsdata } from "./Blogs";
import { useParams, useNavigate } from "react-router-dom";
import "../css/categoryblog.css";

const CategoryBlog = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  // Filter by category first
  const categoryBlogs = useMemo(() => {
    return blogsdata.filter(
      (blog) => blog.category.toLowerCase() === category.toLowerCase()
    );
  }, [category]);

  // Then search inside that category
  const filteredBlogs = useMemo(() => {
    return categoryBlogs.filter(
      (blog) =>
        blog.title.toLowerCase().includes(search.toLowerCase()) ||
        blog.author.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, categoryBlogs]);

  return (
    <div className="category-page">
      <h1 className="category-title">{category} Blogs</h1>

      <input
        type="text"
        placeholder="Search in this category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="category-search"
      />

      <div className="category-container">
        {filteredBlogs.length > 0 ? (
          filteredBlogs.map((blog) => (
            <div
              key={blog.id}
              className="category-card"
              onClick={() => navigate(`/blogs/${blog.id}`)}
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="category-image"
              />

              <div className="category-content">
                <h2>{blog.title}</h2>
                <p>{blog.description}</p>

                <div className="category-meta">
                  <span>✍ {blog.author}</span>
                  <span>📅 {blog.date}</span>
                </div>

                <div className="category-stats">
                  <span>⭐ {blog.rating}</span>
                  <span>👁 {blog.views}</span>
                  <span>❤️ {blog.likes}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <h3 className="no-result">No Blogs Found 😔</h3>
        )}
      </div>
    </div>
  );
};

export default CategoryBlog;