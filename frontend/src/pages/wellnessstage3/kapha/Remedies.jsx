import React from "react";
import { useNavigate } from "react-router-dom";

const KaphaRemedies = () => {
  const navigate = useNavigate();
  return (
    <div style={{ padding: "2rem", minHeight: "100vh", backgroundColor: "#E0FFE6", fontFamily: "Arial, sans-serif" }}>
      <button onClick={() => navigate("/wellness/kapha")} style={styles.backButton}>← Back to Kapha</button>
      <h1 style={{ color: "#228B22" }}>Kapha Health Remedies</h1>
      <ul style={styles.list}>
        <li>Dry brushing and warm oil massage</li>
        <li>Herbs: Ginger, Black Pepper, Turmeric</li>
        <li>Stay active, avoid naps during the day</li>
        <li>Breathing exercises to energize</li>
        <li>Light, stimulating daily routine</li>
      </ul>
    </div>
  );
};

const styles = { backButton: { marginBottom: "1rem", padding: "0.5rem 1rem", backgroundColor: "#32CD32", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }, list: { paddingLeft: "1.2rem", lineHeight: "1.6rem" } };

export default KaphaRemedies;
