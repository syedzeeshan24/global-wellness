import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const DashboardLayout = ({ darkMode, setDarkMode }) => {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar darkMode={darkMode} setDarkMode={setDarkMode} />

      <main
        style={{
          flex: 1,
          padding: "2rem",
          background: darkMode ? "#111" : "#fff",
        }}
      >
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
