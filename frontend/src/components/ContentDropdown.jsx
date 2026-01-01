import React, { useState } from "react";
import { Link } from "react-router-dom";

const ContentDropdown = ({ darkMode }) => {
  const [open, setOpen] = useState(false);

  const toggleDropdown = () => setOpen(!open);

  const linkStyle = {
    color: darkMode ? "#fff" : "#000",
    textDecoration: "none",
    padding: "0.5rem 1rem",
    display: "block",
  };

  const dropdownStyle = {
    display: open ? "block" : "none",
    paddingLeft: "1rem",
    flexDirection: "column",
  };

  return (
    <div>
      <button
        onClick={toggleDropdown}
        style={{
          background: "none",
          border: "none",
          color: darkMode ? "#fff" : "#000",
          fontWeight: "500",
          cursor: "pointer",
          padding: "0.5rem 0",
          textAlign: "left",
        }}
      >
        🎓 Content & Learning {open ? "▲" : "▼"}
      </button>
      <div style={dropdownStyle}>
        <Link to="/articles" style={linkStyle}>
          📚 Articles & Blogs
        </Link>
        <Link to="/videos" style={linkStyle}>
          🎥 Video & Audio Library
        </Link>
        <Link to="/live-classes" style={linkStyle}>
          🖥️ Live Classes / Webinars
        </Link>
        <Link to="/global-tips" style={linkStyle}>
          🌍 Global Health Tips
        </Link>
      </div>
    </div>
  );
};

export default ContentDropdown;
