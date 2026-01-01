import React, { useEffect, useState } from "react";

const workouts = {
  Beginner: [
    { name: "March in Place", time: 40, icon: "🚶" },
    { name: "Jumping Jacks", time: 30, icon: "🤸" },
    { name: "Wall Push-ups", time: 30, icon: "🧱" },
    { name: "Squats", time: 40, icon: "🏋️" },
    { name: "Stretch", time: 40, icon: "🧘" }
  ],
  Intermediate: [
    { name: "High Knees", time: 40, icon: "🔥" },
    { name: "Push-ups", time: 35, icon: "💪" },
    { name: "Lunges", time: 40, icon: "🏃" },
    { name: "Plank", time: 35, icon: "🧱" },
    { name: "Stretch", time: 40, icon: "🧘" }
  ],
  Advanced: [
    { name: "Burpees", time: 35, icon: "⚡" },
    { name: "Jump Squats", time: 40, icon: "🏋️‍♂️" },
    { name: "Mountain Climbers", time: 40, icon: "⛰️" },
    { name: "Plank Hold", time: 45, icon: "🧱" },
    { name: "Cooldown Stretch", time: 45, icon: "🧘" }
  ]
};

const REST = 15;

const PhysicalFitness = () => {
  const [level, setLevel] = useState("Beginner");
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState(0);
  const [time, setTime] = useState(0);
  const [resting, setResting] = useState(false);

  const [xp, setXp] = useState(
    Number(localStorage.getItem("xp")) || 0
  );
  const [streak, setStreak] = useState(
    Number(localStorage.getItem("streak")) || 0
  );

  const exercises = workouts[level];
  const completed = index >= exercises.length;

  useEffect(() => {
    if (!started || paused || completed) return;

    if (time <= 0) {
      if (!resting) {
        setResting(true);
        setTime(REST);
      } else {
        setResting(false);
        setIndex((i) => i + 1);
        setTime(exercises[index + 1]?.time || 0);
      }
      return;
    }

    const t = setTimeout(() => setTime((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [time, started, paused, resting, completed, index, exercises]);

  const startWorkout = () => {
    setStarted(true);
    setIndex(0);
    setResting(false);
    setTime(exercises[0].time);
  };

  const finishWorkout = () => {
    const newXp = xp + 50;
    const newStreak = streak + 1;
    setXp(newXp);
    setStreak(newStreak);
    localStorage.setItem("xp", newXp);
    localStorage.setItem("streak", newStreak);
    setStarted(false);
  };

  return (
    <div style={styles.page}>
      {/* HERO */}
      <div style={styles.hero}>
        <h1>💪 Physical Fitness PRO</h1>
        <p>Train smart • Build streaks • Feel strong</p>
        <div style={styles.stats}>
          <span>🔥 Streak: {streak}</span>
          <span>⭐ XP: {xp}</span>
        </div>
      </div>

      {/* LEVEL SELECTOR */}
      <div style={styles.levels}>
        {Object.keys(workouts).map((lvl) => (
          <button
            key={lvl}
            style={{
              ...styles.levelBtn,
              ...(lvl === level ? styles.levelActive : {})
            }}
            onClick={() => {
              setLevel(lvl);
              setStarted(false);
            }}
          >
            {lvl}
          </button>
        ))}
      </div>

      {/* START */}
      {!started && !completed && (
        <div style={styles.glassCard}>
          <h2>🏁 Ready to Move?</h2>
          <p>{exercises.length} guided exercises</p>
          <button style={styles.primaryBtn} onClick={startWorkout}>
            ▶ Start Workout
          </button>
        </div>
      )}

      {/* WORKOUT */}
      {started && !completed && (
        <div style={styles.glassCard}>
          <h2>{resting ? "😌 Rest" : exercises[index].icon}</h2>
          <h3>{resting ? "Breathe & Relax" : exercises[index].name}</h3>
          <div style={styles.timer}>{time}s</div>

          <progress value={index} max={exercises.length} />

          <div style={styles.controls}>
            <button onClick={() => setPaused(!paused)} style={styles.smallBtn}>
              {paused ? "▶ Resume" : "⏸ Pause"}
            </button>
          </div>
        </div>
      )}

      {/* COMPLETE */}
      {completed && (
        <div style={styles.completeCard}>
          <h2>🎉 Workout Complete</h2>
          <p>You earned <strong>+50 XP</strong></p>
          <p>🔥 Daily goal achieved</p>
          <button
            style={styles.primaryBtn}
            onClick={() => {
              finishWorkout();
              startWorkout();
            }}
          >
            🔁 Exercise Again
          </button>
        </div>
      )}
    </div>
  );
};

/* 🌈 PREMIUM STYLES */
const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    paddingBottom: "2rem"
  },
  hero: {
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "#fff",
    padding: "2rem",
    textAlign: "center",
    borderRadius: "0 0 30px 30px"
  },
  stats: {
    display: "flex",
    justifyContent: "center",
    gap: "1.5rem",
    marginTop: "0.8rem"
  },
  levels: {
    display: "flex",
    justifyContent: "center",
    gap: "0.6rem",
    margin: "1.5rem 0"
  },
  levelBtn: {
    border: "none",
    padding: "0.6rem 1.3rem",
    borderRadius: "20px",
    cursor: "pointer"
  },
  levelActive: {
    background: "#667eea",
    color: "#fff"
  },
  glassCard: {
    maxWidth: "500px",
    margin: "auto",
    background: "rgba(255,255,255,0.9)",
    borderRadius: "18px",
    padding: "2rem",
    textAlign: "center",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
  },
  timer: {
    fontSize: "3rem",
    fontWeight: "bold",
    margin: "1rem 0"
  },
  primaryBtn: {
    background: "#ff9800",
    border: "none",
    padding: "0.8rem 1.6rem",
    borderRadius: "25px",
    fontSize: "1rem",
    cursor: "pointer",
    color: "#fff"
  },
  smallBtn: {
    marginTop: "1rem",
    padding: "0.4rem 1rem",
    borderRadius: "15px",
    border: "none",
    cursor: "pointer"
  },
  controls: {
    marginTop: "1rem"
  },
  completeCard: {
    background: "linear-gradient(135deg, #43e97b, #38f9d7)",
    color: "#000",
    padding: "2rem",
    borderRadius: "22px",
    maxWidth: "500px",
    margin: "auto",
    textAlign: "center"
  }
};

export default PhysicalFitness;
