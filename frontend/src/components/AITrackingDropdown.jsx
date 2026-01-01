// src/components/AITrackingDropdown.jsx
import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AITrackingDropdown = () => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();
  const navigate = useNavigate();

  // Updated paths to match App.jsx
  const options = [
    { label: "AI Wellness Coach", path: "/ai/wellness-coach" },
    { label: "AI Insights", path: "/ai/insights" },
    { label: "AI Personalization", path: "/ai/personalization" },
    { label: "AI Recommendations", path: "/ai/recommendations" },
    { label: "AI Reports", path: "/ai/reports" },
  ];

  const handleOptionClick = (path) => {
    setOpen(false);
    navigate(path);
  };

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} style={{ position: "relative", display: "inline-block" }}>
      <button
        onClick={() => setOpen((prev) => !prev)}
        style={{
          padding: "10px 20px",
          borderRadius: "8px",
          border: "none",
          background: "#6366f1",
          color: "white",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        AI & Personalization ▼
      </button>

      {open && (
        <ul
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            background: "white",
            border: "1px solid #ccc",
            borderRadius: "8px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            listStyle: "none",
            padding: 0,
            margin: 0,
            width: "250px",
            zIndex: 1000,
          }}
        >
          {options.map((opt) => (
            <li
              key={opt.path}
              onClick={() => handleOptionClick(opt.path)}
              style={{
                padding: "12px 16px",
                cursor: "pointer",
                borderBottom: "1px solid #eee",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e6e6ff")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "white")}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AITrackingDropdown;
