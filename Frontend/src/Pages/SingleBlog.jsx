import { blogsdata } from "./Blogs";
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../css/singleblog.css";

const SingleBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const blog = blogsdata.find((e) => e.id === Number(id));

  if (!blog) {
    return <h2 className="not-found">Blog Not Found</h2>;
  }

  return (
    <div className="single-blog">

      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="blog-header">
        <span className="category">{blog.category}</span>
        <h1>{blog.title}</h1>

        <div className="blog-meta">
          <span>By {blog.author}</span>
          <span>{blog.date}</span>
          <span>{blog.readTime}</span>
        </div>
      </div>

      <img
        src={blog.image}
        alt={blog.title}
        className="single-image"
      />

      <div className="single-stats">
        <span>⭐ {blog.rating}</span>
        <span>👁 {blog.views}</span>
        <span>❤️ {blog.likes}</span>
      </div>

      <div className="single-content">
        {blog.content}
      </div>

    </div>
  );
};

export default SingleBlog;