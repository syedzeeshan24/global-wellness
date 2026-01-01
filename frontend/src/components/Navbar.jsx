import React from "react";
import { Link, useNavigate } from "react-router-dom";
import TrackingDropdown from "./TrackingDropdown";
import AITrackingDropdown from "./AITrackingDropdown";
import NutritionDropdown from "./NutritionDropdown";
import WellnessDropdown from "./WellnessDropdown";
import ProgramsDropdown from "./ProgramsDropdown";
import GlobalWellnessDropdown from "./GlobalWellnessDropdown";
import ShopDropdown from "./ShopDropdown"; // ✅ Import ShopDropdown

const Navbar = ({ darkMode, setDarkMode }) => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "1rem 2rem",
        background: darkMode ? "#222" : "#fff",
        alignItems: "center",
        position: "relative",
      }}
    >
      {/* Logo */}
      <div>
        <Link
          to="/"
          style={{
            fontWeight: "bold",
            fontSize: "1.5rem",
            color: darkMode ? "#fff" : "#000",
          }}
        >
          Global Wellness
        </Link>
      </div>

      {/* Links & Dropdowns */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <Link
          to="/articles"
          style={{ margin: "0 1rem", color: darkMode ? "#fff" : "#000" }}
        >
          Articles
        </Link>
        <Link
          to="/dashboard"
          style={{ margin: "0 1rem", color: darkMode ? "#fff" : "#000" }}
        >
          Dashboard
        </Link>

        {/* Dropdowns */}
        <div style={{ margin: "0 1rem" }}><TrackingDropdown /></div>
        <div style={{ margin: "0 1rem" }}><NutritionDropdown /></div>
        <div style={{ margin: "0 1rem" }}><AITrackingDropdown /></div>
        <div style={{ margin: "0 1rem" }}><WellnessDropdown darkMode={darkMode} /></div>
        <div style={{ margin: "0 1rem" }}><ProgramsDropdown darkMode={darkMode} /></div>
        <div style={{ margin: "0 1rem" }}><GlobalWellnessDropdown darkMode={darkMode} /></div>
        <div style={{ margin: "0 1rem" }}><ShopDropdown /></div> {/* ✅ Shop */}

        {/* Login / Logout */}
        {token ? (
          <button
            onClick={handleLogout}
            style={{ margin: "0 1rem", padding: "0.25rem 0.5rem", cursor: "pointer" }}
          >
            Logout
          </button>
        ) : (
          <>
            <Link to="/login" style={{ margin: "0 1rem", color: darkMode ? "#fff" : "#000" }}>Login</Link>
            <Link to="/register" style={{ margin: "0 1rem", color: darkMode ? "#fff" : "#000" }}>Register</Link>
          </>
        )}

        {/* Dark Mode */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{ marginLeft: "1rem", padding: "0.25rem 0.5rem" }}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
