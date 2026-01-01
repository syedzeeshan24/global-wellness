import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const TrackingDropdown = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef();

  const options = [
    { label: "Sleep Tracking", path: "/tracking/sleep" },
    { label: "Nutrition Logging", path: "/tracking/nutrition" },
    { label: "Exercise & Activity Tracking", path: "/tracking/exercise" },
    { label: "Personalized Progress Reports", path: "/tracking/reports" }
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
        onClick={() => setOpen(!open)}
        style={{
          padding: "8px 16px",
          borderRadius: "6px",
          border: "none",
          background: "#22c55e",
          color: "white",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Tracking ▼
      </button>

      {open && (
        <ul
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            background: "white",
            border: "1px solid #ccc",
            borderRadius: "6px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            listStyle: "none",
            padding: 0,
            margin: 0,
            width: "220px",
            zIndex: 1000,
          }}
        >
          {options.map((opt) => (
            <li
              key={opt.path}
              onClick={() => handleOptionClick(opt.path)}
              style={{
                padding: "10px 14px",
                cursor: "pointer",
                borderBottom: "1px solid #eee",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e6f4ea")}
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

export default TrackingDropdown;
