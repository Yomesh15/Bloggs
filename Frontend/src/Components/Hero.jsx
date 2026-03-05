import React from "react";
import { Link } from "react-router-dom";
import "../css/hero.css"

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">

        <h1>
          Write. Share. <span>Inspire.</span>
        </h1>

        <p>
          Bloggs is a modern platform where your ideas come to life.
          Create blogs, share knowledge, and connect with readers worldwide.
        </p>

        <div className="hero-buttons">
          <Link to="/create" className="primary-btn" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Start Writing
          </Link>

          <Link to="/blogs" className="secondary-btn" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Explore Blogs
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Hero;