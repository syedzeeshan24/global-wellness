import React, { useState } from "react";
import { Link } from "react-router-dom";

const ProgramsDropdown = ({ darkMode }) => {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ position: "relative" }}>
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
        Programs ▾
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            top: "35px",
            left: "0",
            background: darkMode ? "#333" : "#fff",
            boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
            padding: "12px 18px",
            minWidth: "240px",
            zIndex: 100,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Link to="/programs/7-day-reset" className="dropdown-link" style={{ margin: "5px 0" }}>7-Day Reset</Link>
          <Link to="/programs/21-day-mindfulness" className="dropdown-link" style={{ margin: "5px 0" }}>21-Day Mindfulness Challenge</Link>
          <Link to="/programs/stress-relief" className="dropdown-link" style={{ margin: "5px 0" }}>Stress-Relief Journey</Link>
          <Link to="/programs/weight-balance" className="dropdown-link" style={{ margin: "5px 0" }}>Weight Balance Program</Link>
          <Link to="/programs/holistic-healing" className="dropdown-link" style={{ margin: "5px 0" }}>Holistic Healing Plans</Link>
        </div>
      )}
    </div>
  );
};

export default ProgramsDropdown;
