// src/components/WellnessTips.jsx
import React, { useEffect, useState } from "react";
import { wellnessTips } from "../data/WellnessTips";

const WellnessTips = ({ region }) => {
  const [tips, setTips] = useState([]);

  useEffect(() => {
    if (region && wellnessTips[region]) {
      setTips(wellnessTips[region]);
    } else {
      setTips(wellnessTips["US"]); // fallback
    }
  }, [region]);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Wellness Tips for {region || "US"}</h2>
      <ul style={styles.list}>
        {tips.map((tip) => (
          <li key={tip.id} style={styles.item}>{tip.text}</li>
        ))}
      </ul>
    </div>
  );
};

const styles = {
  container: {
    padding: "2rem",
    margin: "2rem auto",
    maxWidth: "700px",
    background: "#f0fdf4",
    borderRadius: "15px",
  },
  heading: {
    fontSize: "24px",
    marginBottom: "1rem",
    color: "#22c55e",
  },
  list: {
    listStyle: "disc",
    paddingLeft: "1.5rem",
    color: "#333",
    fontSize: "18px",
    lineHeight: "1.6",
  },
  item: {
    marginBottom: "0.5rem",
  },
};

export default WellnessTips;
