import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* Logo */}
        <div className="logo">
          <Link to="/" onClick={handleScrollTop}>Bloggs</Link>
        </div>

        {/* Menu */}
        <ul className={menuOpen ? "nav-links active" : "nav-links"}>
          <li><Link to="/" onClick={handleScrollTop}>Home</Link></li>
          <li><Link to="/about" onClick={handleScrollTop}>About</Link></li>
          <li><Link to="/blogs" onClick={handleScrollTop}>Blogs</Link></li>
          {token && (
            <li>
              <Link to="/profile" onClick={handleScrollTop}>Profile</Link>
            </li>
          )}

          {token ? (
            <li>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </li>
          ) : (
            <li>
              <Link to="/login" onClick={handleScrollTop} className="login-btn">
                Login
              </Link>
            </li>
          )}
        </ul>

        {/* Hamburger */}
        <div
          className={menuOpen ? "hamburger active" : "hamburger"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;