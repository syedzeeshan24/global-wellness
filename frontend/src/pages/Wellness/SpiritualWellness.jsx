import React, { useEffect, useState } from "react";

const prompts = [
  "What gave you peace today?",
  "What are you learning about yourself?",
  "What made you feel grateful?",
  "What helped you stay calm today?",
  "What positive thought do you want to keep?"
];

const pages = ["Overview", "Meditation", "Gratitude", "Reflection"];

const SpiritualWellness = () => {
  const [page, setPage] = useState("Overview");

  /* Meditation */
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  /* Gratitude */
  const [gratitude, setGratitude] = useState("");
  const [gratitudeList, setGratitudeList] = useState(
    JSON.parse(localStorage.getItem("gratitudeList")) || []
  );

  /* Reflection */
  const [prompt, setPrompt] = useState("");
  const [reflection, setReflection] = useState("");
  const [reflectionList, setReflectionList] = useState(
    JSON.parse(localStorage.getItem("reflectionList")) || []
  );

  /* Stats */
  const [sessions, setSessions] = useState(
    Number(localStorage.getItem("spiritualSessions")) || 0
  );

  /* Meditation Timer */
  useEffect(() => {
    if (!running || time <= 0) return;
    const timer = setTimeout(() => setTime((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [time, running]);

  const startMeditation = (seconds) => {
    setTime(seconds);
    setRunning(true);
  };

  const finishMeditation = () => {
    setRunning(false);
    setTime(0);
    updateSessions();
  };

  const updateSessions = () => {
    const newCount = sessions + 1;
    setSessions(newCount);
    localStorage.setItem("spiritualSessions", newCount);
  };

  /* Gratitude */
  const saveGratitude = () => {
    if (!gratitude.trim()) return;
    const updated = [...gratitudeList, gratitude];
    setGratitudeList(updated);
    localStorage.setItem("gratitudeList", JSON.stringify(updated));
    setGratitude("");
    updateSessions();
  };

  /* Reflection */
  const newPrompt = () => {
    setPrompt(prompts[Math.floor(Math.random() * prompts.length)]);
  };

  const saveReflection = () => {
    if (!reflection.trim()) return;
    const updated = [...reflectionList, { prompt, reflection }];
    setReflectionList(updated);
    localStorage.setItem("reflectionList", JSON.stringify(updated));
    setReflection("");
    updateSessions();
  };

  return (
    <div style={styles.page}>
      {/* HERO */}
      <div style={styles.hero}>
        <h1>🌿 Spiritual Wellness</h1>
        <p>Mindfulness • Reflection • Inner Balance</p>
        <p>🧘 Sessions Completed: <strong>{sessions}</strong></p>
      </div>

      {/* NAV */}
      <div style={styles.nav}>
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => setPage(p)}
            style={{
              ...styles.navBtn,
              ...(page === p ? styles.navActive : {})
            }}
          >
            {p}
          </button>
        ))}
      </div>

      {/* OVERVIEW */}
      {page === "Overview" && (
        <div style={styles.grid}>
          <div style={styles.card}>
            <h3>🧘 Meditation</h3>
            <p>Guided breathing with timer</p>
            <button onClick={() => setPage("Meditation")}>Open</button>
          </div>
          <div style={styles.card}>
            <h3>🙏 Gratitude</h3>
            <p>{gratitudeList.length} saved reflections</p>
            <button onClick={() => setPage("Gratitude")}>Open</button>
          </div>
          <div style={styles.card}>
            <h3>📖 Reflection</h3>
            <p>{reflectionList.length} journal entries</p>
            <button onClick={() => setPage("Reflection")}>Open</button>
          </div>
        </div>
      )}

      {/* MEDITATION */}
      {page === "Meditation" && (
        <div style={styles.glassCard}>
          <h2>🧘 Meditation</h2>
          {time > 0 ? (
            <>
              <div style={styles.timer}>{time}s</div>
              <button onClick={finishMeditation}>Finish</button>
            </>
          ) : (
            <div style={styles.btnGroup}>
              <button onClick={() => startMeditation(60)}>1 min</button>
              <button onClick={() => startMeditation(180)}>3 min</button>
              <button onClick={() => startMeditation(300)}>5 min</button>
            </div>
          )}
        </div>
      )}

      {/* GRATITUDE */}
      {page === "Gratitude" && (
        <div style={styles.glassCard}>
          <h2>🙏 Gratitude Journal</h2>
          <textarea
            value={gratitude}
            onChange={(e) => setGratitude(e.target.value)}
            placeholder="Write something you are thankful for..."
            style={styles.textarea}
          />
          <button onClick={saveGratitude}>Save</button>

          <ul style={styles.list}>
            {gratitudeList.map((g, i) => (
              <li key={i}>• {g}</li>
            ))}
          </ul>
        </div>
      )}

      {/* REFLECTION */}
      {page === "Reflection" && (
        <div style={styles.glassCard}>
          <h2>📖 Reflection</h2>
          <button onClick={newPrompt}>✨ New Prompt</button>
          <p style={styles.prompt}>{prompt}</p>

          <textarea
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            placeholder="Write your thoughts..."
            style={styles.textarea}
          />
          <button onClick={saveReflection}>Save Reflection</button>

          <div style={styles.history}>
            {reflectionList.map((r, i) => (
              <div key={i} style={styles.historyCard}>
                <strong>{r.prompt}</strong>
                <p>{r.reflection}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/* 🌸 STYLES */
const styles = {
  page: { fontFamily: "Arial, sans-serif" },
  hero: {
    background: "linear-gradient(135deg,#a8edea,#fed6e3)",
    padding: "2rem",
    textAlign: "center",
    borderRadius: "0 0 30px 30px"
  },
  nav: {
    display: "flex",
    justifyContent: "center",
    gap: "0.6rem",
    margin: "1.5rem"
  },
  navBtn: {
    padding: "0.6rem 1.2rem",
    borderRadius: "20px",
    border: "none",
    cursor: "pointer"
  },
  navActive: { background: "#6a82fb", color: "#fff" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: "1rem",
    padding: "1rem"
  },
  card: {
    background: "#fff",
    padding: "1.4rem",
    borderRadius: "14px",
    textAlign: "center",
    boxShadow: "0 6px 14px rgba(0,0,0,0.1)"
  },
  glassCard: {
    maxWidth: "550px",
    margin: "auto",
    background: "rgba(255,255,255,0.95)",
    padding: "2rem",
    borderRadius: "18px",
    textAlign: "center",
    boxShadow: "0 10px 20px rgba(0,0,0,0.1)"
  },
  timer: { fontSize: "3rem", margin: "1rem 0" },
  btnGroup: { display: "flex", gap: "0.6rem", justifyContent: "center" },
  textarea: {
    width: "100%",
    minHeight: "90px",
    borderRadius: "10px",
    padding: "0.6rem",
    margin: "1rem 0"
  },
  list: { textAlign: "left" },
  prompt: { fontStyle: "italic", margin: "0.6rem 0" },
  history: { marginTop: "1rem" },
  historyCard: {
    background: "#f5f7ff",
    padding: "0.8rem",
    borderRadius: "10px",
    marginBottom: "0.6rem"
  }
};

export default SpiritualWellness;
