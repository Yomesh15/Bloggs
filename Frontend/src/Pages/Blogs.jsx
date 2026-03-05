import React, { useEffect, useState } from "react";
import "../css/blogs.css";
import { useNavigate } from "react-router-dom";


export const blogsdata = [
  {
    id: 1,
    title: "Mastering React in 2026",
    description: "Complete guide to mastering React with hooks, routing and advanced patterns.",
    content: `
React in 2026 is more powerful than ever. To truly master React, you must understand hooks deeply — useState, useEffect, useMemo and custom hooks.

Start by building small projects. Then move to advanced topics like performance optimization, code splitting, and context API.

Learn routing using React Router, handle protected routes, and manage global state properly.

Finally, understand advanced patterns like compound components, render props, and reusable architecture.

Mastering React is not about syntax — it's about thinking in components.
    `,
    author: "Aman Sharma",
    date: "12 Jan 2026",
    category: "Lifestyle",
    readTime: "6 min read",
    rating: 4.5,
    views: 1200,
    likes: 340,
    image: "https://picsum.photos/800/500?random=21"
  },

  {
    id: 2,
    title: "Node.js Backend Roadmap",
    description: "Step by step backend roadmap using Node, Express and MongoDB.",
    content: `
Backend development requires understanding servers, APIs, and databases.

Start with Node.js fundamentals — event loop, async programming, promises.

Then move to Express.js to build REST APIs. Learn middleware, authentication using JWT, and error handling.

Finally integrate MongoDB and understand schema design and indexing.

A strong backend developer focuses on security, scalability and clean architecture.
    `,
    author: "Rahul Verma",
    date: "18 Jan 2026",
    category: "Technology",
    readTime: "8 min read",
    rating: 4.2,
    views: 890,
    likes: 210,
    image: "https://picsum.photos/800/500?random=22"
  },

  {
    id: 3,
    title: "MongoDB Performance Tips",
    description: "Improve MongoDB performance using indexing and aggregation.",
    content: `
MongoDB performance depends heavily on proper indexing.

Always create indexes for frequently queried fields. Use compound indexes wisely.

Avoid unnecessary large documents. Use projection to limit returned fields.

Aggregation pipelines can improve reporting queries dramatically when optimized correctly.

Monitoring and analyzing slow queries is key to production success.
    `,
    author: "Neha Kapoor",
    date: "25 Jan 2026",
    category: "Technology",
    readTime: "5 min read",
    rating: 4.8,
    views: 1560,
    likes: 480,
    image: "https://picsum.photos/800/500?random=23"
  },

  {
    id: 4,
    title: "Frontend vs Backend Career",
    description: "Which path should you choose in 2026? Detailed comparison.",
    content: `
Frontend developers focus on UI, UX and user interaction.

Backend developers work with servers, APIs and databases.

If you love design and visuals, choose frontend.
If you enjoy logic and systems, backend may suit you better.

Full-stack development combines both but requires consistent learning.

Choose based on interest, not salary trends.
    `,
    author: "Sandeep Kumar",
    date: "2 Feb 2026",
    category: "Business",
    readTime: "4 min read",
    rating: 4.0,
    views: 720,
    likes: 150,
    image: "https://picsum.photos/800/500?random=24"
  },

  {
    id: 5,
    title: "AI in Web Development 2026",
    description: "How artificial intelligence is transforming frontend and backend workflows.",
    content: `
AI tools are helping developers write code faster and more efficiently.

From AI code assistants to automated testing and design suggestions, the workflow is evolving.

Developers must adapt and learn how to integrate AI tools effectively rather than fear automation.

AI is not replacing developers — it is amplifying productivity.
    `,
    author: "Priya Singh",
    date: "10 Feb 2026",
    category: "Travel",
    readTime: "7 min read",
    rating: 4.7,
    views: 1850,
    likes: 520,
    image: "https://picsum.photos/800/500?random=25"
  },

  {
    id: 6,
    title: "Build Secure REST APIs with Express",
    description: "Learn authentication, authorization and security best practices.",
    content: `
Security is crucial in API development.

Implement JWT authentication, hash passwords using bcrypt, and validate user input.

Use HTTPS in production and apply rate limiting to prevent attacks.

Always sanitize data and protect against SQL/NoSQL injection.

Security should never be an afterthought.
    `,
    author: "Arjun Mehta",
    date: "18 Feb 2026",
    category: "Education",
    readTime: "6 min read",
    rating: 4.4,
    views: 980,
    likes: 275,
    image: "https://picsum.photos/800/500?random=26"
  },

  {
    id: 7,
    title: "Scaling MongoDB for Production",
    description: "Advanced indexing, performance optimization and deployment strategies.",
    content: `
Scaling MongoDB requires replica sets and sharding.

Understand horizontal scaling and distribute load efficiently.

Use caching mechanisms like Redis to reduce DB load.

Monitor server metrics and optimize memory usage.

Production readiness requires proper architecture planning.
    `,
    author: "Deepak Roy",
    date: "24 Feb 2026",
    category: "Lifestyle",
    readTime: "9 min read",
    rating: 4.9,
    views: 2200,
    likes: 640,
    image: "https://picsum.photos/800/500?random=27"
  },

  {
    id: 8,
    title: "Freelancing as a MERN Developer",
    description: "Step-by-step roadmap to start earning as a full stack developer.",
    content: `
Start by building a strong portfolio with 3–5 real projects.

Create profiles on freelance platforms and optimize them with proper keywords.

Communicate professionally and always deliver on time.

Build long-term relationships with clients rather than chasing quick money.

Consistency is the key to freelancing success.
    `,
    author: "Karan Patel",
    date: "1 March 2026",
    category: "Programming",
    readTime: "5 min read",
    rating: 4.3,
    views: 760,
    likes: 190,
    image: "https://picsum.photos/800/500?random=28"
  },
  {
    id: 9,
    title: "Future of JavaScript in 2026",
    description: "Explore the upcoming trends and features shaping JavaScript.",
    content: `
JavaScript continues to evolve rapidly with new ECMAScript updates.

Frameworks like React, Vue and Svelte are becoming more optimized.

Understanding core JavaScript deeply is more important than ever.

Developers should focus on performance and modern tooling.
    `,
    author: "Rohit Mehra",
    date: "5 March 2026",
    category: "Technology ",
    readTime: "6 min read",
    rating: 4.6,
    views: 1320,
    likes: 390,
    image: "https://picsum.photos/800/500?random=29"
  },

  {
    id: 10,
    title: "Advanced React Patterns",
    description: "Take your React skills to the next level.",
    content: `
Master compound components, custom hooks and render props.

Understand state management and performance optimization.

Reusable architecture makes large projects maintainable.
    `,
    author: "Anjali Rao",
    date: "7 March 2026",
    category: "Programming",
    readTime: "7 min read",
    rating: 4.8,
    views: 1680,
    likes: 520,
    image: "https://picsum.photos/800/500?random=30"
  },

  {
    id: 11,
    title: "Healthy Morning Routine",
    description: "Simple habits to boost productivity and mental clarity.",
    content: `
Start your day with meditation and light exercise.

Healthy breakfast and proper hydration improve focus.

Consistency builds discipline and long-term success.
    `,
    author: "Simran Kaur",
    date: "9 March 2026",
    category: "Lifestyle",
    readTime: "4 min read",
    rating: 4.3,
    views: 870,
    likes: 210,
    image: "https://picsum.photos/800/500?random=31"
  },

  {
    id: 12,
    title: "Startup Growth Strategies",
    description: "How startups scale from zero to millions.",
    content: `
Focus on product-market fit before scaling.

Marketing and branding play critical roles.

Customer retention is more valuable than acquisition.
    `,
    author: "Vikram Desai",
    date: "10 March 2026",
    category: "Business",
    readTime: "8 min read",
    rating: 4.5,
    views: 1430,
    likes: 360,
    image: "https://picsum.photos/800/500?random=32"
  },

  {
    id: 13,
    title: "Top Programming Languages to Learn",
    description: "Best languages for future developers.",
    content: `
JavaScript, Python and Go remain strong choices.

Choose based on interest and career goals.

Practical projects matter more than theory.
    `,
    author: "Manish Gupta",
    date: "12 March 2026",
    category: "Programming",
    readTime: "6 min read",
    rating: 4.4,
    views: 990,
    likes: 280,
    image: "https://picsum.photos/800/500?random=33"
  },

  {
    id: 14,
    title: "Remote Work Lifestyle",
    description: "Balancing work and life in remote careers.",
    content: `
Remote work offers flexibility and independence.

Time management is crucial.

Create a productive workspace at home.
    `,
    author: "Nikita Sharma",
    date: "14 March 2026",
    category: "Lifestyle",
    readTime: "5 min read",
    rating: 4.2,
    views: 760,
    likes: 190,
    image: "https://picsum.photos/800/500?random=34"
  },

  {
    id: 15,
    title: "Digital Marketing Basics",
    description: "Learn SEO, social media and branding essentials.",
    content: `
SEO improves organic traffic.

Social media builds brand awareness.

Analytics help refine strategies.
    `,
    author: "Harsh Jain",
    date: "16 March 2026",
    category: "Business",
    readTime: "6 min read",
    rating: 4.1,
    views: 810,
    likes: 200,
    image: "https://picsum.photos/800/500?random=35"
  },

  {
    id: 16,
    title: "Online Learning Platforms Compared",
    description: "Best platforms for skill development.",
    content: `
Online education is growing rapidly.

Choose platforms based on course quality and reviews.

Continuous learning ensures career growth.
    `,
    author: "Pooja Malhotra",
    date: "18 March 2026",
    category: "Education",
    readTime: "5 min read",
    rating: 4.6,
    views: 920,
    likes: 250,
    image: "https://picsum.photos/800/500?random=36"
  },

  {
    id: 17,
    title: "Backpacking Across Europe",
    description: "Budget travel tips for beginners.",
    content: `
Plan routes wisely.

Use public transport.

Experience local culture and cuisine.
    `,
    author: "Aditya Kapoor",
    date: "20 March 2026",
    category: "Travel",
    readTime: "7 min read",
    rating: 4.7,
    views: 1100,
    likes: 310,
    image: "https://picsum.photos/800/500?random=37"
  },

  {
    id: 18,
    title: "Cybersecurity Trends 2026",
    description: "Emerging threats and protection strategies.",
    content: `
Cyber threats are increasing with AI advancements.

Zero-trust security models are becoming standard.

Regular audits and updates prevent vulnerabilities.
    `,
    author: "Ritika Sen",
    date: "22 March 2026",
    category: "Technology ",
    readTime: "8 min read",
    rating: 4.9,
    views: 1900,
    likes: 610,
    image: "https://picsum.photos/800/500?random=38"
  }
];


const Blogs = () => {
  const navigate = useNavigate();
  const [search, setsearch] = useState("");

  const handlesearch = (e) => {
    setsearch(e.target.value);
  };

  const handlereadmore = (blog) => {
    navigate(`/blogs/${blog.id}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ✅ FILTER LOGIC (auto search while typing)
  const filteredBlogs = blogsdata.filter((blog) =>
    blog.title.toLowerCase().includes(search.toLowerCase()) ||
    blog.category.toLowerCase().includes(search.toLowerCase()) ||
    blog.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="blogs-page">
      <h1 className="blogs-title">All Blogs</h1>

      <input
        type="text"
        onChange={handlesearch}
        value={search}
        placeholder="Search blogs..."
        className="search-input"
      />

      <div className="blogs-container">
        {filteredBlogs.length > 0 ? (
          filteredBlogs.map((blog) => (
            <div key={blog.id} className="blog-card">
              <img src={blog.image} alt={blog.title} className="blog-image" />

              <div className="blog-content">
                <h2>{blog.title}</h2>
                <p>{blog.description}</p>

                <div className="blog-stats">
                  <span>⭐ {blog.rating}</span>
                  <span>👁 {blog.views}</span>
                  <span>❤️ {blog.likes}</span>
                </div>

                <button
                  className="read-btn"
                  onClick={() => handlereadmore(blog)}
                >
                  Read More
                </button>
              </div>
            </div>
          ))
        ) : (
          <h3 style={{ textAlign: "center", marginTop: "20px" }}>
            No Blogs Found 😔
          </h3>
        )}
      </div>
    </div>
  );
};

export default Blogs;