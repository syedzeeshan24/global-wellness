import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

// Sample exercise data
const exerciseData = {
  "mindful-breathing": {
    title: "Mindful Breathing",
    description: "Deep breathing technique to calm your mind and reduce stress.",
    media: "https://www.youtube.com/embed/inpok4MKVLM",
    tips: [
      "Sit comfortably with your back straight.",
      "Close your eyes and focus on your breath.",
      "Inhale deeply for 4 seconds, hold for 4 seconds, exhale for 6 seconds."
    ]
  },
  "guided-meditation": {
    title: "Guided Meditation",
    description: "Follow guided meditation to improve emotional balance and clarity.",
    media: "https://www.youtube.com/embed/MIr3RsUWrdo",
    tips: [
      "Find a quiet space free of distractions.",
      "Use headphones for better focus.",
      "Try to meditate daily for consistent results."
    ]
  },
  "gratitude-journaling": {
    title: "Gratitude Journaling",
    description: "Write daily things you are grateful for to boost mood and positivity.",
    media: null,
    tips: [
      "Write at least 3 things daily.",
      "Be specific about why you are grateful.",
      "Reflect on your entries weekly."
    ]
  },
};

const ExercisePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const exercise = exerciseData[id];

  const [completed, setCompleted] = useState(false);
  const [mood, setMood] = useState("");

  useEffect(() => {
    const completedExercises = JSON.parse(localStorage.getItem("completedExercises")) || {};
    if (completedExercises[id]) {
      setCompleted(true);
      setMood(completedExercises[id].mood || "");
    }
  }, [id]);

  const markCompleted = () => {
    const completedExercises = JSON.parse(localStorage.getItem("completedExercises")) || {};
    completedExercises[id] = { mood: mood || "neutral", completedAt: new Date() };
    localStorage.setItem("completedExercises", JSON.stringify(completedExercises));
    setCompleted(true);
  };

  if (!exercise) return <p style={{ padding: "2rem" }}>Exercise not found.</p>;

  // Get next exercise for navigation
  const exerciseKeys = Object.keys(exerciseData);
  const currentIndex = exerciseKeys.indexOf(id);
  const nextExercise = exerciseKeys[currentIndex + 1];

  return (
    <div style={{
      padding: "2rem",
      maxWidth: "800px",
      margin: "0 auto",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{
        background: "#f0f4f8",
        padding: "2rem",
        borderRadius: "16px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "1rem", color: "#1a202c" }}>
          {exercise.title}
        </h1>
        <p style={{ fontSize: "1.1rem", lineHeight: "1.6", marginBottom: "1rem" }}>
          {exercise.description}
        </p>

        {exercise.media && (
          <iframe
            width="100%"
            height="400"
            src={exercise.media}
            title={exercise.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ borderRadius: "12px", marginBottom: "1rem" }}
          ></iframe>
        )}

        {exercise.tips && (
          <div style={{ marginTop: "1rem" }}>
            <h3 style={{ marginBottom: "0.5rem" }}>💡 Tips:</h3>
            <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc" }}>
              {exercise.tips.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Mood Tracker */}
        <div style={{ marginTop: "1.5rem" }}>
          <h3 style={{ marginBottom: "0.5rem" }}>How do you feel after this exercise?</h3>
          <select
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            style={{ padding: "0.5rem", borderRadius: "8px", fontSize: "1rem" }}
          >
            <option value="">Select Mood</option>
            <option value="happy">😊 Happy</option>
            <option value="relaxed">😌 Relaxed</option>
            <option value="neutral">😐 Neutral</option>
            <option value="anxious">😟 Anxious</option>
          </select>
          <button
            onClick={markCompleted}
            style={{
              marginLeft: "1rem",
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              border: "none",
              background: "#3182ce",
              color: "#fff",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            ✅ Mark as Completed
          </button>
        </div>

        {/* Completed Info */}
        {completed && (
          <p style={{ color: "green", fontWeight: "bold", marginTop: "1rem" }}>
            🎉 You completed this exercise! Last mood: {mood || "neutral"} 
            on {new Date(JSON.parse(localStorage.getItem("completedExercises"))[id].completedAt).toLocaleDateString()}
          </p>
        )}

        {/* Return Button - ALWAYS visible */}
        <button
          onClick={() => navigate("/wellness/emotional")}
          style={{
            marginTop: "1rem",
            padding: "0.75rem 1.5rem",
            borderRadius: "8px",
            border: "none",
            background: "#2b6cb0",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          🔙 Return to Emotional Balance Page
        </button>

        {/* Redo Exercise */}
        {completed && (
          <button
            onClick={() => {
              setCompleted(false);
              setMood("");
            }}
            style={{
              marginTop: "1rem",
              marginLeft: "1rem",
              padding: "0.75rem 1.5rem",
              borderRadius: "8px",
              border: "none",
              background: "#d69e2e",
              color: "#fff",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            🔄 Redo Exercise
          </button>
        )}

        {/* Next Exercise */}
        {nextExercise && !completed && (
          <button
            onClick={() => navigate(`/wellness/exercise/${nextExercise}`)}
            style={{
              marginTop: "2rem",
              padding: "0.75rem 1.5rem",
              borderRadius: "8px",
              border: "none",
              background: "#2f855a",
              color: "#fff",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            ➡️ Next Exercise
          </button>
        )}
      </div>
    </div>
  );
};

export default ExercisePage;
