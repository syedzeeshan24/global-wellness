import React from "react";
import { useNavigate } from "react-router-dom";

const KaphaExercises = () => {
  const navigate = useNavigate();
  return (
    <div style={{ padding: "2rem", minHeight: "100vh", backgroundColor: "#DFFFE0", fontFamily: "Arial, sans-serif" }}>
      <button onClick={() => navigate("/wellness/kapha")} style={styles.backButton}>← Back to Kapha</button>
      <h1 style={{ color: "#32CD32" }}>Kapha Exercises</h1>
      <p>Stimulating and energizing exercises reduce Kapha heaviness:</p>
      <ul style={styles.list}>
        <li>Cardio: brisk walking, jogging, cycling</li>
        <li>Dynamic yoga: Sun Salutations, Warrior poses</li>
        <li>Outdoor sports and activities</li>
        <li>Morning routines to wake up the body</li>
      </ul>
    </div>
  );
};

const styles = { backButton: { marginBottom: "1rem", padding: "0.5rem 1rem", backgroundColor: "#32CD32", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }, list: { paddingLeft: "1.2rem", lineHeight: "1.6rem" } };

export default KaphaExercises;
