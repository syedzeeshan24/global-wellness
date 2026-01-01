import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import TrackingDropdown from "./TrackingDropdown";
import AITrackingDropdown from "./AITrackingDropdown";
import NutritionDropdown from "./NutritionDropdown";

const Sidebar = ({ darkMode, setDarkMode }) => {
  const [contentOpen, setContentOpen] = useState(false);
  const [wellnessOpen, setWellnessOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const [globalWellnessOpen, setGlobalWellnessOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false); // New state for Shop dropdown

  const contentRef = useRef();
  const wellnessRef = useRef();
  const programsRef = useRef();
  const globalWellnessRef = useRef();
  const shopRef = useRef(); // New ref for Shop dropdown

  // Close dropdowns if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (contentRef.current && !contentRef.current.contains(event.target)) {
        setContentOpen(false);
      }
      if (wellnessRef.current && !wellnessRef.current.contains(event.target)) {
        setWellnessOpen(false);
      }
      if (programsRef.current && !programsRef.current.contains(event.target)) {
        setProgramsOpen(false);
      }
      if (globalWellnessRef.current && !globalWellnessRef.current.contains(event.target)) {
        setGlobalWellnessOpen(false);
      }
      if (shopRef.current && !shopRef.current.contains(event.target)) {
        setShopOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <aside
      style={{
        width: "240px",
        minHeight: "100vh",
        background: darkMode ? "#222" : "#f9f9f9",
        padding: "1.5rem 1rem",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Logo */}
      <Link
        to="/"
        style={{
          fontWeight: "bold",
          fontSize: "1.5rem",
          marginBottom: "2rem",
          color: darkMode ? "#fff" : "#000",
          textDecoration: "none",
        }}
      >
        Global Wellness
      </Link>

      {/* Navigation */}
      <nav style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <Link to="/home" style={linkStyle(darkMode)}>🏠 Home</Link>

        {/* Wellness Categories Dropdown */}
        <div ref={wellnessRef}>
          <button
            onClick={() => setWellnessOpen(!wellnessOpen)}
            style={dropdownButtonStyle(darkMode)}
          >
            🌿 Wellness Categories {wellnessOpen ? "▲" : "▼"}
          </button>
          {wellnessOpen && (
            <div style={dropdownContentStyle}>
              <Link to="/wellness/mental" style={linkStyle(darkMode)}>Mental Wellness</Link>
              <Link to="/wellness/physical" style={linkStyle(darkMode)}>Physical Fitness</Link>
              <Link to="/wellness/nutrition" style={linkStyle(darkMode)}>Nutrition & Healthy Eating</Link>
              <Link to="/wellness/sleep" style={linkStyle(darkMode)}>Sleep & Recovery</Link>
              <Link to="/wellness/emotional" style={linkStyle(darkMode)}>Emotional Balance</Link>
              <Link to="/wellness/spiritual" style={linkStyle(darkMode)}>Spiritual Wellness</Link>
            </div>
          )}
        </div>

        {/* Programs & Journeys Dropdown */}
        <div ref={programsRef}>
          <button
            onClick={() => setProgramsOpen(!programsOpen)}
            style={dropdownButtonStyle(darkMode)}
          >
            🏃 Programs & Journeys {programsOpen ? "▲" : "▼"}
          </button>
          {programsOpen && (
            <div style={dropdownContentStyle}>
              <Link to="/programs/7-day-reset" style={linkStyle(darkMode)}>7-Day Reset</Link>
              <Link to="/programs/21-day-mindfulness" style={linkStyle(darkMode)}>21-Day Mindfulness Challenge</Link>
              <Link to="/programs/stress-relief" style={linkStyle(darkMode)}>Stress-Relief Journey</Link>
              <Link to="/programs/weight-balance" style={linkStyle(darkMode)}>Weight Balance Program</Link>
              <Link to="/programs/holistic-healing" style={linkStyle(darkMode)}>Holistic Healing Plans</Link>
            </div>
          )}
        </div>

        {/* Traditional & Global Wellness Dropdown */}
        <div ref={globalWellnessRef}>
          <button
            onClick={() => setGlobalWellnessOpen(!globalWellnessOpen)}
            style={dropdownButtonStyle(darkMode)}
          >
            🌍 Traditional & Global Wellness {globalWellnessOpen ? "▲" : "▼"}
          </button>
          {globalWellnessOpen && (
            <div style={dropdownContentStyle}>
              <Link to="/wellness/ayurveda" style={linkStyle(darkMode)}>Ayurveda</Link>
              <Link to="/wellness/yoga-meditation" style={linkStyle(darkMode)}>Yoga & Meditation</Link>
              <Link to="/wellness/tcm" style={linkStyle(darkMode)}>Traditional Chinese Medicine</Link>
              <Link to="/wellness/indigenous" style={linkStyle(darkMode)}>Indigenous Healing Practices</Link>
              <Link to="/wellness/herbal" style={linkStyle(darkMode)}>Herbal & Natural Remedies</Link>
            </div>
          )}
        </div>

        {/* Content & Learning Dropdown */}
        <div ref={contentRef}>
          <button
            onClick={() => setContentOpen(!contentOpen)}
            style={dropdownButtonStyle(darkMode)}
          >
            🎓 Content & Learning {contentOpen ? "▲" : "▼"}
          </button>
          {contentOpen && (
            <div style={dropdownContentStyle}>
              <Link to="/articles" style={linkStyle(darkMode)}>📚 Articles & Blogs</Link>
              <Link to="/videos" style={linkStyle(darkMode)}>🎥 Video & Audio Library</Link>
              <Link to="/live-classes" style={linkStyle(darkMode)}>🖥️ Live Classes / Webinars</Link>
              <Link to="/global-tips" style={linkStyle(darkMode)}>🌍 Global Health Tips</Link>
            </div>
          )}
        </div>

        {/* Shop / Products Dropdown */}
        <div ref={shopRef}>
          <button
            onClick={() => setShopOpen(!shopOpen)}
            style={dropdownButtonStyle(darkMode)}
          >
            🛒 Shop {shopOpen ? "▲" : "▼"}
          </button>
          {shopOpen && (
            <div style={dropdownContentStyle}>
              <Link to="/shop/supplements" style={linkStyle(darkMode)}>Supplements</Link>
              <Link to="/shop/equipment" style={linkStyle(darkMode)}>Equipment & Gear</Link>
              <Link to="/shop/books" style={linkStyle(darkMode)}>Books & Guides</Link>
              <Link to="/shop/gift-cards" style={linkStyle(darkMode)}>Gift Cards</Link>
            </div>
          )}
        </div>

        {/* Other components */}
        <Link to="/dashboard" style={linkStyle(darkMode)}>📊 Dashboard</Link>
        <AITrackingDropdown />
        <TrackingDropdown />
        <NutritionDropdown />

        {/* Auth Links */}
        <Link to="/login" style={linkStyle(darkMode)}>Login</Link>
        <Link to="/register" style={linkStyle(darkMode)}>Register</Link>
      </nav>

      {/* Dark Mode Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        style={{
          marginTop: "auto",
          padding: "0.5rem",
          cursor: "pointer",
          background: "none",
          border: "1px solid",
          borderColor: darkMode ? "#fff" : "#000",
          color: darkMode ? "#fff" : "#000",
        }}
      >
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
    </aside>
  );
};

// Styles
const linkStyle = (darkMode) => ({
  color: darkMode ? "#fff" : "#000",
  textDecoration: "none",
  fontWeight: "500",
  padding: "0.5rem 0",
  display: "block",
});

const dropdownButtonStyle = (darkMode) => ({
  background: "none",
  border: "none",
  color: darkMode ? "#fff" : "#000",
  fontWeight: "500",
  cursor: "pointer",
  padding: "0.5rem 0",
  textAlign: "left",
});

const dropdownContentStyle = {
  display: "flex",
  flexDirection: "column",
  paddingLeft: "1rem",
};

export default Sidebar;
