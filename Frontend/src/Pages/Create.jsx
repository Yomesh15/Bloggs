import React, { useState, useEffect } from "react";
import "../css/create.css";

const Create = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  // Lock background scroll when modal or loader opens
  useEffect(() => {
    if (showModal || loading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showModal, loading]);

  // Close modal on ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setShowModal(false);
      }
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file && ["image/jpeg", "image/jpg", "image/png"].includes(file.type)) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    } else {
      alert("Only JPG, JPEG, PNG files are allowed!");
    }
  };

  const handlePublishClick = (e) => {
    e.preventDefault();
    setShowModal(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const confirmPublish = () => {
    setShowModal(false);
    setLoading(true);

    setTimeout(() => {
      console.log("Blog Data:", form);
      console.log("Selected Image:", image);

      setLoading(false);
      alert("Blog Published Successfully 🚀");

      setForm({
        title: "",
        description: "",
        category: "",
      });
      setImage(null);
      setPreview(null);
    }, 3000);
  };

  return (
    <div className="create-container">
      <h2>Create New Blog</h2>

      <form className="create-form">
        <input
          type="text"
          name="title"
          placeholder="Blog Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Write your blog here..."
          rows="6"
          value={form.description}
          onChange={handleChange}
          required
        ></textarea>

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          required
        />

        <label className="file-label">
          Select Image (JPG, JPEG, PNG)
          <input
            type="file"
            accept=".jpg,.jpeg,.png"
            onChange={handleImageChange}
          />
        </label>

        {preview && (
          <div className="image-preview">
            <img src={preview} alt="Preview" />
          </div>
        )}

        <button
          onClick={handlePublishClick}
          className="publish-btn"
          disabled={loading}
        >
          Publish Blog
        </button>
      </form>

      {/* Loader */}
      {loading && (
        <div className="loader-overlay">
          <div className="loader"></div>
          <p>Publishing your blog...</p>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>⚠ Warning</h3>
            <p>
              Your blog is going public.
              <br />
              Click confirm to publish.
            </p>

            <div className="modal-buttons">
              <button
                className="cancel-btn"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>

              <button className="confirm-btn" onClick={confirmPublish}>
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Create;