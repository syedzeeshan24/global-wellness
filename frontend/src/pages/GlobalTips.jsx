import React from "react";

const GlobalTips = () => {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>🌍 Global Health Tips</h1>
      <p>Discover wellness advice tailored to different countries and cultures.</p>

      {/* Example tips cards */}
      <div style={{ marginTop: "2rem" }}>
        <div style={cardStyle}>
          <h3>Ayurvedic Daily Routine</h3>
          <p>Tips from India for balance, energy, and mental clarity.</p>
        </div>
        <div style={cardStyle}>
          <h3>Nordic Winter Wellness</h3>
          <p>How Scandinavians stay active and healthy during cold months.</p>
        </div>
      </div>
    </div>
  );
};

const cardStyle = {
  border: "1px solid #ccc",
  borderRadius: "8px",
  padding: "1rem",
  marginBottom: "1rem",
  maxWidth: "500px",
};

export default GlobalTips;
