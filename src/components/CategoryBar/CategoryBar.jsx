import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./CategoryBarNew.css";

function CategoryBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Cars",
    "Bikes",
    "Properties",
    "Electronics & Appliances",
    "Mobiles",
    "Commercial Vehicle & Spares",
    "Jobs",
    "Furniture",
    "Fashion",
    "Pets",
    "Books, Sports & Hobbies",
    "Services",
  ];

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    const path = location.pathname;
    const searchParams = new URLSearchParams(location.search);

    if (category === "All") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", category);
    }

    navigate(`${path}?${searchParams.toString()}`);
    setShowDropdown(false);
  };

  return (
    <>
      <div className="cb-category-bar py-2 border-bottom bg-white">
        <div className="container-fluid d-flex align-items-center">
          <button
            className="cb-all-cat-btn me-3 d-flex align-items-center"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <i className="bi bi-list me-1" /> ALL CATEGORIES
          </button>

          
          <div className="d-flex flex-nowrap flex-md-wrap gap-2 align-items-center flex-grow-1 cb-category-scroll">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className={`cb-cat-link ${
                  selectedCategory === cat ? "cb-cat-selected" : ""
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="ms-2 ms-md-auto fw-semibold text-muted small d-none d-sm-block">
            |{" "}
            {new Date().toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </div>
        </div>
      </div>

      {showDropdown && (
        <div className="cb-mega-modal">
          <div className="cb-mega-content-modal shadow-lg">
            <div className="cb-mega-header">
              <h5 className="mb-0">All Categories</h5>
              <button
                className="cb-close-btn"
                onClick={() => setShowDropdown(false)}
              >
                ✕
              </button>
            </div>

            <div className="cb-mega-grid">
              {categories.map((category, index) => (
                <div
                  key={index}
                  className="cb-mega-item"
                  onClick={() => handleCategoryClick(category)}
                >
                  {category}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default CategoryBar;