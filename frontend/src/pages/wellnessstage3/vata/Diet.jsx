import React from "react";
import { useNavigate } from "react-router-dom";

const VataDiet = () => {
  const navigate = useNavigate();
  return (
    <div style={{ padding: "2rem", minHeight: "100vh", backgroundColor: "#FFF5E6", fontFamily: "Arial, sans-serif" }}>
      <button onClick={() => navigate("/wellness/vata")} style={styles.backButton}>
        ← Back to Vata
      </button>
      <h1 style={{ color: "#FF6347" }}>Vata Diet Plan</h1>
      <p>Warm, nourishing, and grounding foods help balance Vata. Follow this plan daily:</p>
      <ul style={styles.list}>
        <li><strong>Breakfast:</strong> Warm oatmeal with milk, cinnamon, and nuts</li>
        <li><strong>Lunch:</strong> Stews, cooked vegetables, rice, lentils</li>
        <li><strong>Snacks:</strong> Herbal teas, dried fruits, nut butters</li>
        <li><strong>Dinner:</strong> Light soups or khichdi, avoid raw/cold foods</li>
      </ul>
      <p>Avoid cold, dry foods, excess caffeine, fried foods.</p>
    </div>
  );
};

const styles = {
  backButton: { marginBottom: "1rem", padding: "0.5rem 1rem", backgroundColor: "#FF8C00", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" },
  list: { paddingLeft: "1.2rem", lineHeight: "1.6rem" }
};

export default VataDiet;
