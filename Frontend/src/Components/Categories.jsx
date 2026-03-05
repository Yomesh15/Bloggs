import React from "react";
import "../css/categories.css";
import { useNavigate } from "react-router-dom";

const categories = [
  { id: 1, name: "Technology", icon: "💻" },
  { id: 2, name: "Programming", icon: "🧑‍💻" },
  { id: 3, name: "Lifestyle", icon: "🌿" },
  { id: 4, name: "Business", icon: "📈" },
  { id: 5, name: "Education", icon: "🎓" },
  { id: 6, name: "Travel", icon: "✈️" },
];

const Categories = ({ onSelectCategory }) => {
  const navigate = useNavigate()

  return (
    <section className="categories">
      <div className="categories-container">
        <h2 className="categories-title">Explore Categories</h2>

        <div className="categories-grid">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="category-card"
              onClick={() => {
                onSelectCategory && onSelectCategory(cat.name)
                navigate(`/categoryblog/${cat.name}`) 
                window.scrollTo({ top: 0, behavior: "smooth" })
              }}
            >
              <span className="category-icon">{cat.icon}</span>
              <h3>{cat.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;