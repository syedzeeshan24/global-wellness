import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ShopDropdown = ({ darkMode }) => {
  const [open, setOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const ref = useRef(null);
  const navigate = useNavigate();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch unique categories from backend
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/shop");
        if (!res.ok) throw new Error("Failed to fetch categories");
        const data = await res.json();

        const uniqueCategories = [
          ...new Set(data.map((product) => product.category.toLowerCase())),
        ];
        setCategories(uniqueCategories);
      } catch (err) {
        console.error("Error fetching shop categories:", err);
      }
    };

    fetchCategories();
  }, []);

  const goToCategory = (category) => {
    // Navigate to ShopPage with lowercase category (backend expects this)
    navigate(`/shop/${category}`);
    setOpen(false);
  };

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          fontSize: "1rem",
          color: darkMode ? "#fff" : "#000",
        }}
      >
        🛍️ Shop ▾
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            top: "2.2rem",
            left: 0,
            background: darkMode ? "#333" : "#fff",
            color: darkMode ? "#fff" : "#000",
            borderRadius: "8px",
            boxShadow: "0 8px 16px rgba(0,0,0,0.2)",
            minWidth: "180px",
            zIndex: 1000,
          }}
        >
          {categories.map((cat) => (
            <div
              key={cat}
              onClick={() => goToCategory(cat)}
              style={{
                padding: "10px 15px",
                cursor: "pointer",
                borderBottom: "1px solid",
                borderColor: darkMode ? "#555" : "#eee",
              }}
              onMouseEnter={(e) =>
                (e.target.style.background = darkMode ? "#444" : "#f8fafc")
              }
              onMouseLeave={(e) =>
                (e.target.style.background = "transparent")
              }
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ShopDropdown;
