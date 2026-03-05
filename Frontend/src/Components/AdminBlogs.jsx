import React, { useState } from "react";

const AdminBlogs = () => {
  const [blogs, setBlogs] = useState([
    { id: 1, title: "React Guide", author: "Yomesh" },
    { id: 2, title: "Node Backend", author: "Admin" },
  ]);

  const deleteBlog = (id) => {
    const confirmDelete = window.confirm("Are you sure?");
    if (confirmDelete) {
      setBlogs(blogs.filter((blog) => blog.id !== id));
    }
  };

  const editBlog = (id) => {
    alert("Redirect to Edit Page with ID: " + id);
  };

  return (
    <div>
      <h1>Manage Blogs</h1>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {blogs.map((blog) => (
              <tr key={blog.id}>
                <td>{blog.title}</td>
                <td>{blog.author}</td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => editBlog(blog.id)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteBlog(blog.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminBlogs;