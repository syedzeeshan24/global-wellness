import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

const GlobalWellnessDropdown = ({ darkMode }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          background: "none",
          border: "none",
          color: darkMode ? "#fff" : "#000",
          cursor: "pointer",
          fontWeight: "500",
        }}
      >
        🌍 Traditional & Global Wellness {open ? "▲" : "▼"}
      </button>
      {open && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            background: darkMode ? "#333" : "#fff",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            padding: "0.5rem 1rem",
            display: "flex",
            flexDirection: "column",
            minWidth: "200px",
            zIndex: 100,
          }}
        >
          <Link to="/wellness/ayurveda" style={linkStyle(darkMode)}>Ayurveda</Link>
          <Link to="/wellness/yoga-meditation" style={linkStyle(darkMode)}>Yoga & Meditation</Link>
          <Link to="/wellness/tcm" style={linkStyle(darkMode)}>Traditional Chinese Medicine</Link>
          <Link to="/wellness/indigenous" style={linkStyle(darkMode)}>Indigenous Healing Practices</Link>
          <Link to="/wellness/herbal" style={linkStyle(darkMode)}>Herbal & Natural Remedies</Link>
        </div>
      )}
    </div>
  );
};

const linkStyle = (darkMode) => ({
  color: darkMode ? "#fff" : "#000",
  textDecoration: "none",
  padding: "0.25rem 0",
});

export default GlobalWellnessDropdown;
