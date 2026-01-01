import React from "react";
import { useNavigate } from "react-router-dom";

const PittaDiet = () => {
  const navigate = useNavigate();
  return (
    <div style={{ padding: "2rem", minHeight: "100vh", backgroundColor: "#FFD1DC", fontFamily: "Arial, sans-serif" }}>
      <button onClick={() => navigate("/wellness/pitta")} style={styles.backButton}>← Back to Pitta</button>
      <h1 style={{ color: "#FF4500" }}>Pitta Diet Plan</h1>
      <p>Cooling foods help balance Pitta and reduce heat and inflammation:</p>
      <ul style={styles.list}>
        <li>Fruits: melons, apples, pears</li>
        <li>Vegetables: cucumber, zucchini, leafy greens</li>
        <li>Grains: rice, barley, oats</li>
        <li>Legumes: mung beans, lentils</li>
        <li>Avoid: spicy, fried, sour, and heavy oily foods</li>
      </ul>
    </div>
  );
};

const styles = { backButton: { marginBottom: "1rem", padding: "0.5rem 1rem", backgroundColor: "#FF6347", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }, list: { paddingLeft: "1.2rem", lineHeight: "1.6rem" } };

export default PittaDiet;
