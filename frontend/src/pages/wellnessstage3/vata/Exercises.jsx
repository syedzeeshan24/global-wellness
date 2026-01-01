import React from "react";
import { useNavigate } from "react-router-dom";

const VataExercises = () => {
  const navigate = useNavigate();
  return (
    <div style={{ padding: "2rem", minHeight: "100vh", backgroundColor: "#FFE4C4", fontFamily: "Arial, sans-serif" }}>
      <button onClick={() => navigate("/wellness/vata")} style={styles.backButton}>← Back to Vata</button>
      <h1 style={{ color: "#FF7F50" }}>Vata Daily Exercises</h1>
      <p>Gentle, grounding movements calm Vata and improve circulation:</p>
      <ul style={styles.list}>
        <li>Meditation or deep breathing (10–15 min daily)</li>
        <li>Gentle yoga poses: Child’s Pose, Cat-Cow, Forward Bend</li>
        <li>Light walking or tai chi</li>
        <li>Abhyanga (self-massage with warm oil) before shower</li>
      </ul>
      <p>Focus on slow, deliberate, and calming routines.</p>
    </div>
  );
};

const styles = {
  backButton: { marginBottom: "1rem", padding: "0.5rem 1rem", backgroundColor: "#FF7F50", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" },
  list: { paddingLeft: "1.2rem", lineHeight: "1.6rem" }
};

export default VataExercises;
