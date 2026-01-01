import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const NutritionDropdown = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const go = (path) => {
    navigate(path);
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
          fontSize: "1rem"
        }}
      >
        🍎 Nutrition ▾
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            top: "2.2rem",
            left: 0,
            background: "#fff",
            borderRadius: "14px",
            boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
            minWidth: "240px",
            zIndex: 1000
          }}
        >
          <Item label="🌍 Recipe Finder" onClick={() => go("/nutrition/recipes")} />
          <Item label="🥗 Meal Planner" onClick={() => go("/nutrition/meal-planner")} />
          <Item label="🛒 Grocery List" onClick={() => go("/nutrition/grocery-list")} />
        </div>
      )}
    </div>
  );
};

const Item = ({ label, onClick }) => (
  <div
    onClick={onClick}
    style={{
      padding: "14px 18px",
      cursor: "pointer",
      borderBottom: "1px solid #f1f1f1"
    }}
    onMouseEnter={(e) => (e.target.style.background = "#f8fafc")}
    onMouseLeave={(e) => (e.target.style.background = "transparent")}
  >
    {label}
  </div>
);

export default NutritionDropdown;
