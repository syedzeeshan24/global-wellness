// src/pages/ai/AIPersonalization.jsx
import React, { useState } from "react";

const AIPersonalization = () => {
  const [userGoal, setUserGoal] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [savedRecommendations, setSavedRecommendations] = useState([]);
  const [mood, setMood] = useState("neutral");

  const handleGenerateRecommendation = () => {
    if (!userGoal) return;

    // Simulated AI recommendation logic
    const newRecommendation = `Personalized recommendation for "${userGoal}"${
      mood !== "neutral" ? ` (Mood: ${mood})` : ""
    }: Include daily 30-min exercise, maintain 7-8 hours sleep, follow a balanced diet, and practice mindfulness.`;

    setRecommendation(newRecommendation);
    setUserGoal("");
  };

  const handleSaveRecommendation = () => {
    if (recommendation) {
      setSavedRecommendations([...savedRecommendations, recommendation]);
      setRecommendation("");
    }
  };

  const handleDownloadRecommendations = () => {
    if (savedRecommendations.length === 0) return;
    const blob = new Blob([savedRecommendations.join("\n\n")], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "personalized_recommendations.txt";
    link.click();
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>AI Personalization</h2>
      <p>Get AI-based personalized wellness recommendations tailored to your goals.</p>

      <div style={{ marginTop: "1rem" }}>
        <input
          type="text"
          value={userGoal}
          onChange={(e) => setUserGoal(e.target.value)}
          placeholder="Enter your wellness goal (e.g., improve sleep)"
          style={{ width: "300px", padding: "0.5rem" }}
        />
        <select
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          style={{ marginLeft: "10px", padding: "0.5rem" }}
        >
          <option value="neutral">Neutral Mood</option>
          <option value="stressed">Stressed</option>
          <option value="happy">Happy</option>
          <option value="tired">Tired</option>
        </select>
        <button
          onClick={handleGenerateRecommendation}
          style={{ marginLeft: "10px", padding: "0.5rem 1rem", cursor: "pointer" }}
        >
          Get Recommendation
        </button>
      </div>

      {recommendation && (
        <div style={{ marginTop: "1rem", color: "green", fontWeight: "bold" }}>
          <p>{recommendation}</p>
          <button
            onClick={handleSaveRecommendation}
            style={{ marginTop: "0.5rem", padding: "0.25rem 0.5rem", cursor: "pointer" }}
          >
            Save Recommendation
          </button>
        </div>
      )}

      {savedRecommendations.length > 0 && (
        <div style={{ marginTop: "2rem", padding: "1rem", border: "1px dashed #ccc" }}>
          <h3>Saved Recommendations</h3>
          <ul>
            {savedRecommendations.map((rec, index) => (
              <li key={index} style={{ marginBottom: "0.5rem" }}>
                {rec}
              </li>
            ))}
          </ul>
          <button
            onClick={handleDownloadRecommendations}
            style={{ padding: "0.5rem 1rem", cursor: "pointer", marginTop: "1rem" }}
          >
            Download All
          </button>
        </div>
      )}

      <div style={{ marginTop: "2rem", padding: "1rem", border: "1px dashed #ccc" }}>
        <h3>Premium Features:</h3>
        <ul>
          <li>Save multiple personalized recommendations for future reference.</li>
          <li>Download all recommendations as a text file.</li>
          <li>Mood-based AI suggestions for tailored wellness plans.</li>
          <li>Weekly summary email (premium subscription required).</li>
          <li>Integration with tracking data to give advanced insights.</li>
        </ul>
      </div>
    </div>
  );
};

export default AIPersonalization;
