import React from "react";
import { useNavigate } from "react-router-dom";

const KaphaDiet = () => {
  const navigate = useNavigate();
  return (
    <div style={{ padding: "2rem", minHeight: "100vh", backgroundColor: "#C1FFD7", fontFamily: "Arial, sans-serif" }}>
      <button onClick={() => navigate("/wellness/kapha")} style={styles.backButton}>← Back to Kapha</button>
      <h1 style={{ color: "#228B22" }}>Kapha Diet Plan</h1>
      <p>Light, warm, and stimulating foods help balance Kapha:</p>
      <ul style={styles.list}>
        <li>Grains: barley, millet, quinoa</li>
        <li>Vegetables: leafy greens, peppers, broccoli</li>
        <li>Legumes: lentils, mung beans</li>
        <li>Spices: ginger, black pepper, turmeric</li>
        <li>Avoid: dairy, sweets, heavy fried foods</li>
      </ul>
    </div>
  );
};

const styles = { backButton: { marginBottom: "1rem", padding: "0.5rem 1rem", backgroundColor: "#32CD32", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }, list: { paddingLeft: "1.2rem", lineHeight: "1.6rem" } };

export default KaphaDiet;
