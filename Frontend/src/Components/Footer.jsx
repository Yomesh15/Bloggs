import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../css/footer.css";
import axios from "axios";

const Footer = () => {
  const [form, setform] = useState({
    email: ""
  })
  const handlechange = (e) => {
    setform({
      ...form,
      [e.target.name]: e.target.value
    })
  }
  const savemail = async (e) => {
    e.preventDefault()
    try {
      await axios.post("http://localhost:2006/api/savemail", form)
      alert("Subscribed successfully!")
      window.scrollTo({ top: 0, behavior: "smooth" })
    } catch (error) {
      alert("Subscription failed. Please try again later.")
    }
  }
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-brand">
          <h2>Bloggs</h2>
          <p>
            Share your ideas with the world. Bloggs is a modern platform
            built for creators, writers, and developers.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Home</Link></li>
            <li><Link to="/blogs" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Blogs</Link></li>
            <li><Link to="/about" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>About</Link></li>
            <li><Link to="/login" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Login</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <h3>Subscribe</h3>
          <p>Get latest blog updates directly to your inbox.</p>
          <div className="newsletter-box">
            <input type="email" placeholder="Enter your email" name="email" value={form.email} onChange={handlechange} />
            <button onClick={savemail}>Subscribe</button>
          </div>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Bloggs. All rights reserved.</p>
      </div>

    </footer>
  );
};

export default Footer;