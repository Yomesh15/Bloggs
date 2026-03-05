import React from "react";
import "../css/about.css";

const About = () => {
  return (
    <div className="about-container">

      {/* Hero Section */}
      <section className="about-hero">
        <h1>About Bloggs</h1>
        <p>
          A modern platform where ideas meet creativity. Share your thoughts,
          inspire others, and build your digital voice.
        </p>
      </section>

      {/* About Content */}
      <section className="about-content">
        <div className="about-text">
          <h2>Our Story</h2>
          <p>
            Bloggs was created to provide a clean and powerful blogging
            platform for writers, developers, and creators. We believe
            everyone has something valuable to share with the world.
          </p>
          <p>
            Whether you're writing tech blogs, personal stories, or tutorials,
            Bloggs gives you the tools to express yourself freely.
          </p>
        </div>

        <div className="about-cards">
          <div className="card">
            <h3>🚀 Our Mission</h3>
            <p>
              To empower creators with a simple, fast, and beautiful platform
              to publish content without limits.
            </p>
          </div>

          <div className="card">
            <h3>🌍 Our Vision</h3>
            <p>
              To become a community-driven blogging platform where ideas grow
              and voices are heard globally.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-section">
        <h2>Why Choose Bloggs?</h2>
        <div className="why-grid">
          <div>✔ Clean & Minimal Design</div>
          <div>✔ Secure Authentication</div>
          <div>✔ Fast Performance</div>
          <div>✔ Built with MERN Stack</div>
        </div>
      </section>

    </div>
  );
};

export default About;