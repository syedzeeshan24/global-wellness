import React, { useState, useEffect } from "react";

const InteractiveToolsPage = () => {
  const isPremium = localStorage.getItem("premium") === "true";

  // Workout Planner State
  const [workouts, setWorkouts] = useState([]);
  const [newWorkout, setNewWorkout] = useState("");

  // Nutrition Planner State
  const [meals, setMeals] = useState([]);
  const [newMeal, setNewMeal] = useState("");

  // Gamification State
  const [points, setPoints] = useState(0);
  const [level, setLevel] = useState(1);
  const [streak, setStreak] = useState(0);

  // Badges
  const [badges, setBadges] = useState([]);

  // Add workout
  const addWorkout = () => {
    if (!isPremium) {
      alert("Upgrade to Premium to access full features!");
      return;
    }
    if (newWorkout.trim() !== "") {
      setWorkouts([...workouts, newWorkout]);
      setNewWorkout("");
      setPoints(prev => prev + 10);
      setStreak(prev => prev + 1);
    }
  };

  // Add meal
  const addMeal = () => {
    if (!isPremium) {
      alert("Upgrade to Premium to access full features!");
      return;
    }
    if (newMeal.trim() !== "") {
      setMeals([...meals, newMeal]);
      setNewMeal("");
      setPoints(prev => prev + 5);
      setStreak(prev => prev + 1);
    }
  };

  // Level up & badges
  useEffect(() => {
    const newLevel = Math.floor(points / 50) + 1;
    if (newLevel > level) setLevel(newLevel);

    const newBadges = [];
    if (points >= 50) newBadges.push("Rising Star 🌟");
    if (points >= 100) newBadges.push("Wellness Warrior 🏆");
    setBadges(newBadges);
  }, [points]);

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>Interactive Tools ⚡</h2>
      <p style={styles.subtitle}>Plan workouts, track meals, and gamify your wellness journey.</p>

      {/* Workout / Yoga Planner */}
      <section style={styles.section}>
        <h3>🏋️ Workout / Yoga Planner</h3>
        <div style={styles.inputGroup}>
          <input
            type="text"
            placeholder={isPremium ? "Enter workout or yoga session" : "Premium feature"}
            value={newWorkout}
            onChange={e => setNewWorkout(e.target.value)}
            style={styles.input}
            disabled={!isPremium}
          />
          <button onClick={addWorkout} style={styles.primaryBtn}>
            Add Workout
          </button>
        </div>
        {workouts.length > 0 && (
          <ul style={styles.list}>
            {workouts.map((w, idx) => (
              <li key={idx}>{w}</li>
            ))}
          </ul>
        )}
      </section>

      {/* Recipe & Nutrition Planner */}
      <section style={styles.section}>
        <h3>🍏 Recipe & Nutrition Planner</h3>
        <div style={styles.inputGroup}>
          <input
            type="text"
            placeholder={isPremium ? "Enter healthy meal" : "Premium feature"}
            value={newMeal}
            onChange={e => setNewMeal(e.target.value)}
            style={styles.input}
            disabled={!isPremium}
          />
          <button onClick={addMeal} style={styles.primaryBtn}>
            Add Meal
          </button>
        </div>
        {meals.length > 0 && (
          <ul style={styles.list}>
            {meals.map((m, idx) => (
              <li key={idx}>{m}</li>
            ))}
          </ul>
        )}
      </section>

      {/* Wellness Gamification */}
      <section style={styles.gamification}>
        <h3>🎮 Wellness Gamification</h3>
        <p>
          Points: <strong>{points}</strong> | Level: <strong>{level}</strong> | Streak: <strong>{streak} days</strong>
        </p>
        {badges.length > 0 && (
          <p>
            Badges: {badges.map((b, idx) => <span key={idx} style={styles.badge}>{b}</span>)}
          </p>
        )}
        <div style={styles.progressBar}>
          <div style={{ ...styles.progress, width: `${(points % 50) * 2}%` }}></div>
        </div>
        {!isPremium && (
          <div style={styles.lock}>
            🔒 Upgrade to Premium to unlock full gamification features and premium templates!
            <button style={styles.upgradeBtn}>Upgrade Now</button>
          </div>
        )}
      </section>
    </div>
  );
};

const styles = {
  page: {
    padding: "2rem",
    maxWidth: "900px",
    margin: "0 auto",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  title: { fontSize: "32px", marginBottom: "0.5rem" },
  subtitle: { color: "#666", marginBottom: "2rem" },
  section: { marginBottom: "2rem" },
  inputGroup: { display: "flex", marginBottom: "1rem" },
  input: { padding: "8px", flex: 1, borderRadius: "8px", border: "1px solid #ccc", marginRight: "10px" },
  primaryBtn: {
    padding: "10px 16px",
    border: "none",
    borderRadius: "10px",
    background: "#22c55e",
    color: "#fff",
    cursor: "pointer",
  },
  list: { marginTop: "1rem", paddingLeft: "1.2rem" },
  gamification: {
    marginTop: "2rem",
    padding: "1.5rem",
    background: "linear-gradient(135deg, #e0f7fa, #f1f8e9)",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
  },
  badge: {
    display: "inline-block",
    background: "#ffe082",
    color: "#333",
    padding: "4px 8px",
    borderRadius: "8px",
    marginRight: "6px",
    fontSize: "0.85rem",
  },
  progressBar: {
    width: "100%",
    height: "12px",
    backgroundColor: "#ddd",
    borderRadius: "10px",
    marginTop: "10px",
  },
  progress: {
    height: "100%",
    backgroundColor: "#22c55e",
    borderRadius: "10px",
    transition: "width 0.3s ease-in-out",
  },
  lock: {
    marginTop: "1rem",
    background: "linear-gradient(135deg, #fef2f2, #fff1f2)",
    padding: "1rem",
    borderRadius: "10px",
    textAlign: "center",
    color: "#ef4444",
  },
  upgradeBtn: {
    marginTop: "8px",
    padding: "8px 14px",
    border: "none",
    borderRadius: "8px",
    background: "#ef4444",
    color: "#fff",
    cursor: "pointer",
  },
};

export default InteractiveToolsPage;
