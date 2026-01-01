import React from "react";
import { useNavigate } from "react-router-dom";

const VataRemedies = () => {
  const navigate = useNavigate();
  return (
    <div style={{ padding: "2rem", minHeight: "100vh", backgroundColor: "#FFF0F5", fontFamily: "Arial, sans-serif" }}>
      <button onClick={() => navigate("/wellness/vata")} style={styles.backButton}>← Back to Vata</button>
      <h1 style={{ color: "#FF6347" }}>Vata Health Remedies</h1>
      <p>Simple daily habits help balance Vata:</p>
      <ul style={styles.list}>
        <li>Abhyanga: self-massage with warm sesame or almond oil</li>
        <li>Keep warm, avoid cold environments</li>
        <li>Regular sleep schedule</li>
        <li>Herbs: Ashwagandha, Ginger, Cinnamon</li>
        <li>Stay hydrated with warm herbal teas</li>
      </ul>
    </div>
  );
};

const styles = {
  backButton: { marginBottom: "1rem", padding: "0.5rem 1rem", backgroundColor: "#FF8C00", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" },
  list: { paddingLeft: "1.2rem", lineHeight: "1.6rem" }
};

export default VataRemedies;
