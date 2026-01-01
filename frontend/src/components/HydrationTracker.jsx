import React, { useState } from "react";

const HydrationTracker = () => {
  const [water, setWater] = useState(0);
  const addGlass = () => setWater(prev => prev + 1);
  const reset = () => setWater(0);

  return (
    <div style={{ padding: "20px", background: "#e0f7fa", borderRadius: "8px", marginBottom: "20px" }}>
      <h3>Daily Water Intake 💧</h3>
      <p>Glasses drank: {water}</p>
      <button onClick={addGlass}>Add Glass</button>
      <button onClick={reset} style={{ marginLeft: "10px" }}>Reset</button>
    </div>
  );
};

export default HydrationTracker;
