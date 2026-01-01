import React from "react";

const LiveClasses = () => {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>🖥️ Live Classes & Webinars</h1>
      <p>Join live fitness classes, mindfulness workshops, or Q&A sessions with experts.</p>

      {/* Example live session cards */}
      <div style={{ marginTop: "2rem" }}>
        <div style={cardStyle}>
          <h3>Live Yoga Session</h3>
          <p>Next class: Tomorrow at 7 AM GMT</p>
          <button style={buttonStyle}>Join Live</button>
        </div>
        <div style={cardStyle}>
          <h3>Nutrition Q&A Webinar</h3>
          <p>Next session: Friday at 5 PM GMT</p>
          <button style={buttonStyle}>Register</button>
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

const buttonStyle = {
  padding: "0.5rem 1rem",
  cursor: "pointer",
  marginTop: "0.5rem",
};

export default LiveClasses;
