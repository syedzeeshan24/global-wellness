import React from "react";
import { useNavigate } from "react-router-dom";

const PittaRemedies = () => {
  const navigate = useNavigate();
  return (
    <div style={{ padding: "2rem", minHeight: "100vh", backgroundColor: "#FFDDF4", fontFamily: "Arial, sans-serif" }}>
      <button onClick={() => navigate("/wellness/pitta")} style={styles.backButton}>← Back to Pitta</button>
      <h1 style={{ color: "#FF4500" }}>Pitta Health Remedies</h1>
      <ul style={styles.list}>
        <li>Cool baths or showers</li>
        <li>Herbs: Aloe Vera, Coriander, Turmeric</li>
        <li>Spend time in nature, avoid overheating</li>
        <li>Practice calming meditation</li>
        <li>Use cooling essential oils: sandalwood, rose</li>
      </ul>
    </div>
  );
};

const styles = { backButton: { marginBottom: "1rem", padding: "0.5rem 1rem", backgroundColor: "#FF6347", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }, list: { paddingLeft: "1.2rem", lineHeight: "1.6rem" } };

export default PittaRemedies;
