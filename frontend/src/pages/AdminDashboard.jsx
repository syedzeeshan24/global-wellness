import React from "react";
import AdminVideos from "./AdminVideos";

const AdminDashboard = () => {
  const role = localStorage.getItem("role");

  if (role !== "admin") {
    return <h2 style={{ textAlign: "center" }}>Access Denied 🚫</h2>;
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h1>🎬 Admin Dashboard</h1>
      <AdminVideos />
    </div>
  );
};

export default AdminDashboard;
