import React, { useState } from "react";

const WellnessChallenge = () => {
  const [completed, setCompleted] = useState(false);
  return (
    <div style={{ padding: "20px", background: "#f3e5f5", borderRadius: "8px", marginBottom: "20px" }}>
      <h3>🌟 Today’s Challenge</h3>
      <p>Do 10 minutes of meditation</p>
      <button onClick={() => setCompleted(true)} disabled={completed}>
        {completed ? "Completed ✅" : "Mark as Done"}
      </button>
    </div>
  );
};

export default WellnessChallenge;
