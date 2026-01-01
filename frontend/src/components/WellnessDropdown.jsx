import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

const WellnessDropdown = ({ darkMode }) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();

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

  const menuStyle = {
    position: "absolute",
    top: "35px",
    left: "0",
    background: darkMode ? "#333" : "#fff",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    padding: "12px 18px",
    minWidth: "240px",
    display: open ? "block" : "none",
    borderRadius: "6px",
    zIndex: 1000,
  };

  const linkStyle = {
    display: "block",
    padding: "8px 0",
    color: darkMode ? "#fff" : "#000",
    textDecoration: "none",
    cursor: "pointer",
  };

  return (
    <div ref={dropdownRef} style={{ position: "relative", margin: "0 1rem" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          fontWeight: "600",
          color: darkMode ? "#fff" : "#000",
        }}
      >
        Wellness ▾
      </button>

      <div style={menuStyle}>
        <Link to="/wellness/mental" style={linkStyle}>🧠 Mental Wellness</Link>
        <Link to="/wellness/physical" style={linkStyle}>💪 Physical Fitness</Link>
        <Link to="/wellness/nutrition" style={linkStyle}>🍎 Nutrition & Healthy Eating</Link>
        <Link to="/wellness/sleep" style={linkStyle}>🌙 Sleep & Recovery</Link>
        <Link to="/wellness/emotional" style={linkStyle}>💛 Emotional Balance</Link>
        <Link to="/wellness/spiritual" style={linkStyle}>🧘 Spiritual Wellness</Link>
      </div>
    </div>
  );
};

export default WellnessDropdown;
