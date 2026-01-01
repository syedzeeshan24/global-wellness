import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// Sample exercises data
const exercises = [
  {
    id: "mindful-breathing",
    title: "Mindful Breathing",
    description: "Practice deep breathing to reduce stress and improve focus.",
    duration: "5-10 mins",
    media: "https://www.youtube.com/embed/inpok4MKVLM", // example video
  },
  {
    id: "guided-meditation",
    title: "Guided Meditation",
    description: "Follow guided meditation sessions to balance your emotions.",
    duration: "10-20 mins",
    media: "https://www.youtube.com/embed/MIr3RsUWrdo",
  },
  {
    id: "gratitude-journaling",
    title: "Gratitude Journaling",
    description: "Write down things you're grateful for to improve emotional well-being.",
    duration: "5-15 mins",
    media: null, // no video for journaling
  },
];

const tips = [
  {
    question: "How to manage anxiety?",
    answer:
      "Practice deep breathing, mindfulness meditation, and break tasks into smaller steps.",
  },
  {
    question: "How to deal with negative emotions?",
    answer:
      "Acknowledge them without judgment, journal your feelings, or talk with a trusted friend.",
  },
  {
    question: "Best way to stay emotionally balanced daily?",
    answer:
      "Regular exercise, proper sleep, mindfulness, and maintaining social connections help.",
  },
];

const EmotionalBalance = () => {
  const [activeTip, setActiveTip] = useState(null);
  const [mood, setMood] = useState("");
  const navigate = useNavigate();

  const toggleTip = (index) => {
    setActiveTip(activeTip === index ? null : index);
  };

  const handleMoodSelect = (selectedMood) => {
    setMood(selectedMood);
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      {/* Hero Section */}
      <div
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "#fff",
          padding: "4rem 2rem",
          textAlign: "center",
          borderRadius: "0 0 20px 20px",
        }}
      >
        <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>Emotional Balance</h1>
        <p style={{ fontSize: "1.25rem", maxWidth: "600px", margin: "0 auto" }}>
          Discover techniques, exercises, and tips to manage stress, anxiety, and emotions effectively.
        </p>
      </div>

      {/* Exercises / Activities */}
      <div style={{ padding: "2rem" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Try These Exercises</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {exercises.map((exercise) => (
            <div
              key={exercise.id}
              onClick={() => navigate(`/wellness/exercise/${exercise.id}`)}
              style={{
                background: "#f4f4f4",
                padding: "1.5rem",
                borderRadius: "12px",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                transition: "transform 0.2s",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <h3 style={{ marginBottom: "0.5rem" }}>{exercise.title}</h3>
              <p style={{ marginBottom: "0.5rem", color: "#555" }}>{exercise.description}</p>
              <span style={{ fontWeight: "bold", color: "#333" }}>{exercise.duration}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Embedded Media Section */}
      <div style={{ padding: "2rem" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Featured Video</h2>
        <iframe
          width="100%"
          height="400"
          src={exercises[0].media}
          title="Featured Meditation"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ borderRadius: "12px" }}
        ></iframe>
      </div>

      {/* Tips / Accordion */}
      <div style={{ padding: "2rem", background: "#fdfdfd" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Tips & FAQs</h2>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          {tips.map((tip, index) => (
            <div
              key={index}
              style={{
                marginBottom: "1rem",
                borderRadius: "10px",
                border: "1px solid #ddd",
                overflow: "hidden",
              }}
            >
              <button
                onClick={() => toggleTip(index)}
                style={{
                  width: "100%",
                  padding: "1rem",
                  textAlign: "left",
                  background: activeTip === index ? "#4caf50" : "#eee",
                  color: activeTip === index ? "#fff" : "#333",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: "bold",
                  fontSize: "1.1rem",
                  transition: "background 0.3s",
                }}
              >
                {tip.question}
              </button>
              {activeTip === index && (
                <div style={{ padding: "1rem", background: "#fff", color: "#555" }}>
                  {tip.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Mood Tracker */}
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>How Are You Feeling Today?</h2>
        {["😊 Happy", "😔 Sad", "😌 Relaxed", "😠 Stressed"].map((m) => (
          <button
            key={m}
            onClick={() => handleMoodSelect(m)}
            style={{
              margin: "0.5rem",
              padding: "0.75rem 1.5rem",
              borderRadius: "8px",
              border: mood === m ? "2px solid #4caf50" : "1px solid #ccc",
              background: mood === m ? "#e8f5e9" : "#f4f4f4",
              cursor: "pointer",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            {m}
          </button>
        ))}
        {mood && <p style={{ marginTop: "1rem", fontWeight: "bold" }}>You selected: {mood}</p>}
      </div>
    </div>
  );
};

export default EmotionalBalance;
