// src/pages/ai/AIRecommendations.jsx
import React, { useState } from "react";

const AIRecommendations = () => {
  const [goal, setGoal] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [premiumUnlocked, setPremiumUnlocked] = useState(false);

  const handleGenerateRecommendations = () => {
    if (!goal) return;

    // Simulate AI-generated suggestions
    const basicRecs = [
      `Exercise at least 30 mins daily for "${goal}"`,
      `Maintain 7-8 hours of sleep for better "${goal}" results`,
      `Follow a balanced diet to support "${goal}"`,
    ];

    const premiumRecs = [
      `Track heart rate variability to optimize workouts for "${goal}"`,
      `Use AI meal planner to customize nutrition for "${goal}"`,
      `Get weekly trend analysis to monitor "${goal}" progress`,
    ];

    setRecommendations(premiumUnlocked ? [...basicRecs, ...premiumRecs] : basicRecs);
    setGoal("");
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>AI Recommendations</h2>
      <p>Get AI-generated suggestions for nutrition, exercise, and sleep.</p>

      <div style={{ marginTop: "1rem" }}>
        <input
          type="text"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="Enter your wellness goal (e.g., improve fitness)"
          style={{ width: "300px", padding: "0.5rem" }}
        />
        <button
          onClick={handleGenerateRecommendations}
          style={{
            marginLeft: "10px",
            padding: "0.5rem 1rem",
            cursor: "pointer",
            background: "#3b82f6",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
          }}
        >
          Get Recommendations
        </button>
      </div>

      {recommendations.length > 0 && (
        <div style={{ marginTop: "1rem" }}>
          <h3>Recommendations:</h3>
          <ul>
            {recommendations.map((rec, index) => (
              <li key={index} style={{ marginBottom: "0.5rem" }}>
                {rec}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Premium Features Section */}
      <div
        style={{
          marginTop: "2rem",
          padding: "1rem",
          border: "1px dashed #ccc",
          borderRadius: "8px",
          background: "#f0f9ff",
        }}
      >
        <h3>Premium Features:</h3>
        <ul>
          <li>Advanced personalized suggestions based on your past data</li>
          <li>AI meal and workout planner tailored to your wellness goal</li>
          <li>Weekly trend analysis and progress tracking</li>
          <li>Integration with wearable devices for precise insights</li>
        </ul>
        <button
          onClick={() => setPremiumUnlocked(true)}
          style={{
            marginTop: "10px",
            padding: "0.5rem 1rem",
            background: "#16a34a",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Unlock Premium Features
        </button>
      </div>
    </div>
  );
};

export default AIRecommendations;
