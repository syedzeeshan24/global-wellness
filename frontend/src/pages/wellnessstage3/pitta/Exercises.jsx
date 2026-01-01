import React from "react";
import { useNavigate } from "react-router-dom";

const PittaExercises = () => {
  const navigate = useNavigate();
  return (
    <div style={{ padding: "2rem", minHeight: "100vh", backgroundColor: "#FFE4E1", fontFamily: "Arial, sans-serif" }}>
      <button onClick={() => navigate("/wellness/pitta")} style={styles.backButton}>← Back to Pitta</button>
      <h1 style={{ color: "#FF4500" }}>Pitta Exercises</h1>
      <p>Cooling, calming exercises reduce excess heat and stress:</p>
      <ul style={styles.list}>
        <li>Meditation & deep breathing</li>
        <li>Swimming or light jogging</li>
        <li>Yoga poses: Forward Fold, Cobra, Cat-Cow</li>
        <li>Evening walks in cool environment</li>
      </ul>
    </div>
  );
};

const styles = { backButton: { marginBottom: "1rem", padding: "0.5rem 1rem", backgroundColor: "#FF6347", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }, list: { paddingLeft: "1.2rem", lineHeight: "1.6rem" } };

export default PittaExercises;
