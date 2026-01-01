import React, { useState } from "react";

const MentalWellness = () => {
  const [activeTab, setActiveTab] = useState("tips");
  const [mood, setMood] = useState(null);

  const affirmations = [
    "You are doing your best, and that is enough.",
    "Your feelings matter.",
    "Every day is a new opportunity to grow.",
    "You are stronger than you think.",
    "Small steps still move you forward."
  ];

  const randomAffirmation =
    affirmations[Math.floor(Math.random() * affirmations.length)];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🌿 Mental Wellness</h1>
      <p style={styles.subtitle}>
        Tools, habits, and support to help you feel balanced and calm.
      </p>

      {/* Tabs */}
      <div style={styles.tabContainer}>
        {["tips", "exercises", "mood", "resources"].map((tab) => (
          <button
            key={tab}
            style={{
              ...styles.tab,
              ...(activeTab === tab ? styles.activeTab : {})
            }}
            onClick={() => setActiveTab(tab)}
          >
            {tab.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div style={styles.contentBox}>
        {activeTab === "tips" && (
          <div>
            <h2>💡 Wellness Tips</h2>
            <ul>
              <li>Maintain a regular sleep schedule</li>
              <li>Take breaks from screens</li>
              <li>Talk about your feelings with someone you trust</li>
              <li>Stay active with light movement</li>
            </ul>
            <div style={styles.card}>
              <strong>Daily Affirmation:</strong>
              <p>{randomAffirmation}</p>
            </div>
          </div>
        )}

        {activeTab === "exercises" && (
          <div>
            <h2>🧘 Mind Exercises</h2>
            <div style={styles.cardGrid}>
              <div style={styles.card}>
                <h3>Deep Breathing</h3>
                <p>Breathe in for 4 seconds, hold for 4, out for 4.</p>
              </div>
              <div style={styles.card}>
                <h3>Gratitude Pause</h3>
                <p>List 3 things you are grateful for today.</p>
              </div>
              <div style={styles.card}>
                <h3>Mindful Break</h3>
                <p>Close your eyes and focus on sounds around you.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "mood" && (
          <div>
            <h2>😊 Mood Tracker</h2>
            <p>How are you feeling right now?</p>
            <div style={styles.moodButtons}>
              {["😊", "😐", "😔", "😄", "😌"].map((emoji) => (
                <button
                  key={emoji}
                  style={styles.moodButton}
                  onClick={() => setMood(emoji)}
                >
                  {emoji}
                </button>
              ))}
            </div>
            {mood && (
              <p style={{ marginTop: "1rem" }}>
                You selected: <strong>{mood}</strong>
              </p>
            )}
          </div>
        )}

        {activeTab === "resources" && (
          <div>
            <h2>📘 Helpful Resources</h2>
            <ul>
              <li>Journaling for self-reflection</li>
              <li>Guided meditation apps</li>
              <li>School counselors or trusted adults</li>
              <li>Creative outlets like art or music</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

/* Styles */
const styles = {
  container: {
    padding: "2rem",
    maxWidth: "900px",
    margin: "auto",
    fontFamily: "Arial, sans-serif"
  },
  title: {
    textAlign: "center",
    fontSize: "2.5rem"
  },
  subtitle: {
    textAlign: "center",
    color: "#555"
  },
  tabContainer: {
    display: "flex",
    justifyContent: "center",
    marginTop: "1.5rem",
    gap: "0.5rem"
  },
  tab: {
    padding: "0.6rem 1.2rem",
    border: "none",
    borderRadius: "20px",
    cursor: "pointer",
    background: "#e0e0e0"
  },
  activeTab: {
    background: "#6c63ff",
    color: "#fff"
  },
  contentBox: {
    marginTop: "2rem",
    background: "#f9f9f9",
    padding: "1.5rem",
    borderRadius: "12px"
  },
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "1rem"
  },
  card: {
    background: "#fff",
    padding: "1rem",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)"
  },
  moodButtons: {
    display: "flex",
    gap: "0.5rem",
    marginTop: "1rem"
  },
  moodButton: {
    fontSize: "1.5rem",
    padding: "0.5rem",
    borderRadius: "50%",
    border: "none",
    cursor: "pointer"
  }
};

export default MentalWellness;
