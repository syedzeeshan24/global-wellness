import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Bar } from "react-chartjs-2";
import 'chart.js/auto';
import jsPDF from "jspdf";

// Sample sleep exercises
const sleepExercises = [
  {
    id: "progressive-muscle-relaxation",
    title: "Progressive Muscle Relaxation",
    description: "Step-by-step tension and relaxation of each muscle group.",
    media: "https://www.youtube.com/embed/1nZEdqcGVzo",
  },
  {
    id: "guided-sleep-meditation",
    title: "Guided Sleep Meditation",
    description: "Meditation to calm your mind before bedtime.",
    media: "https://www.youtube.com/embed/1vx8iUvfyCY",
  },
  {
    id: "sleep-journaling",
    title: "Sleep Journaling",
    description: "Track your sleep habits and patterns for improvement.",
    media: null,
  },
];

// Helpers
const getTodayKey = () => new Date().toISOString().split("T")[0];
const getWeekKeys = () => {
  const today = new Date();
  const weekStart = today.getDate() - today.getDay() + 1; // Monday start
  const weekKeys = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(today.setDate(weekStart + i));
    weekKeys.push(d.toISOString().split("T")[0]);
  }
  return weekKeys;
};
const calculateStreak = (history) => {
  const weekKeys = getWeekKeys();
  let streak = 0;
  for (let date of weekKeys) {
    if (history[date] && history[date] > 0) streak++;
  }
  return streak;
};

const getBadges = (streak) => {
  const badges = [];
  if (streak >= 1) badges.push("🌱 Starter Badge");
  if (streak >= 3) badges.push("🔥 Consistency Badge");
  if (streak >= 5) badges.push("💎 Sleep Master Badge");
  if (streak === 7) badges.push("🏆 Weekly Champion Badge");
  return badges;
};

const SleepRecovery = () => {
  const navigate = useNavigate();
  const [completedExercises, setCompletedExercises] = useState({});
  const [points, setPoints] = useState(0);
  const [history, setHistory] = useState({});
  const [weeklyStreak, setWeeklyStreak] = useState(0);
  const [badges, setBadges] = useState([]);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("sleepData")) || {};
    setCompletedExercises(saved.completed || {});
    setPoints(saved.points || 0);
    setHistory(saved.history || {});
    const streak = calculateStreak(saved.history || {});
    setWeeklyStreak(streak);
    setBadges(getBadges(streak));

    // Daily reminder notification
    const todayKey = getTodayKey();
    if (!saved.history?.[todayKey]) {
      setShowNotification(true);
    }
  }, []);

  const saveData = (completed, pointsData, historyData) => {
    localStorage.setItem("sleepData", JSON.stringify({ completed, points: pointsData, history: historyData }));
  };

  const markCompleted = (id) => {
    const todayKey = getTodayKey();
    const updatedCompleted = { ...completedExercises, [id]: true };
    const updatedHistory = { ...history, [todayKey]: (history[todayKey] || 0) + 1 };
    const newPoints = points + 10;
    const streak = calculateStreak(updatedHistory);

    setCompletedExercises(updatedCompleted);
    setHistory(updatedHistory);
    setPoints(newPoints);
    setWeeklyStreak(streak);
    setBadges(getBadges(streak));
    setShowNotification(false);
    saveData(updatedCompleted, newPoints, updatedHistory);
  };

  const redoExercise = (id) => {
    const updatedCompleted = { ...completedExercises };
    delete updatedCompleted[id];
    const newPoints = points > 0 ? points - 10 : 0;

    setCompletedExercises(updatedCompleted);
    setPoints(newPoints);
    saveData(updatedCompleted, newPoints, history);
  };

  const resetWeek = () => {
    setHistory({});
    setCompletedExercises({});
    setPoints(0);
    setWeeklyStreak(0);
    setBadges([]);
    setShowNotification(true);
    localStorage.removeItem("sleepData");
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Weekly Sleep Exercise Report", 14, 22);
    doc.setFontSize(12);
    doc.text(`Completed Exercises: ${Object.keys(completedExercises).length}`, 14, 32);
    doc.text(`Points Earned: ${points}`, 14, 40);
    doc.text(`Weekly Streak: ${weeklyStreak} / 7`, 14, 48);
    doc.text("Daily Completion:", 14, 56);

    const weekKeys = getWeekKeys();
    weekKeys.forEach((day, idx) => {
      doc.text(`${day}: ${history[day] || 0}`, 20, 64 + idx * 8);
    });

    doc.save("Sleep_Weekly_Report.pdf");
  };

  const weekKeys = getWeekKeys();
  const chartData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Exercises Completed",
        data: weekKeys.map((key) => history[key] || 0),
        backgroundColor: weekKeys.map((key) =>
          key === getTodayKey() ? "rgba(255,99,132,0.8)" : "rgba(54,162,235,0.7)"
        ),
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  };
  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
    },
    scales: { y: { beginAtZero: true, stepSize: 1 } },
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "1000px", margin: "0 auto", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      <h1 style={{ fontSize: "3rem", color: "#2d3748" }}>Sleep & Recovery 🌙</h1>
      <p style={{ fontSize: "1.2rem", color: "#4a5568" }}>
        Track your sleep exercises daily and improve your rest with guided content.
      </p>

      {showNotification && (
        <div style={{ background: "#e6fffa", padding: "1rem", borderRadius: "8px", marginTop: "1rem", color: "#2c7a7b" }}>
          🛌 Don't forget to complete today's sleep exercises!
        </div>
      )}

      {/* Stats */}
      <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
        <div style={statCardStyle("linear-gradient(135deg, #667eea, #764ba2)")}>
          <h3>Completed Exercises</h3>
          <p>{Object.keys(completedExercises).length} / {sleepExercises.length}</p>
        </div>
        <div style={statCardStyle("linear-gradient(135deg, #f6ad55, #ed64a6)")}>
          <h3>Weekly Streak 🔥</h3>
          <p>{weeklyStreak} / 7 days</p>
        </div>
        <div style={statCardStyle("linear-gradient(135deg, #38b2ac, #4299e1)")}>
          <h3>Points Earned ⭐</h3>
          <p>{points}</p>
        </div>
      </div>

      {/* Badges */}
      {badges.length > 0 && (
        <div style={{ marginTop: "1.5rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          {badges.map((badge, idx) => (
            <div key={idx} style={{ background: "#faf089", padding: "0.5rem 1rem", borderRadius: "12px", fontWeight: "bold", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
              {badge}
            </div>
          ))}
        </div>
      )}

      {/* Exercises */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginTop: "2rem" }}>
        {sleepExercises.map((ex) => (
          <div key={ex.id} style={exerciseCardStyle}>
            <h3>{ex.title}</h3>
            <p>{ex.description}</p>
            {ex.media && (
              <iframe
                width="100%"
                height="300"
                src={ex.media}
                title={ex.title}
                frameBorder="0"
                allowFullScreen
                style={{ borderRadius: "12px", marginTop: "0.5rem" }}
              ></iframe>
            )}
            <div style={{ marginTop: "0.5rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              {!completedExercises[ex.id] ? (
                <button onClick={() => markCompleted(ex.id)} style={buttonStyle("#3182ce")}>✅ Mark Completed</button>
              ) : (
                <button onClick={() => redoExercise(ex.id)} style={buttonStyle("#d69e2e")}>🔄 Redo Exercise</button>
              )}
              <button onClick={() => alert(`Share ${ex.title} on social media!`)} style={buttonStyle("#38a169")}>🔗 Share</button>
            </div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div style={{ marginTop: "2rem", padding: "1rem", borderRadius: "12px", background: "#edf2f7" }}>
        <h3>Weekly Exercise Completion</h3>
        <Bar data={chartData} options={chartOptions} />
        <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
          <button onClick={downloadPDF} style={buttonStyle("#805ad5")}>📄 Download PDF Report</button>
          <button onClick={resetWeek} style={buttonStyle("#e53e3e")}>🗑️ Reset Week</button>
        </div>
      </div>

      {/* Return Button */}
      <button onClick={() => navigate("/wellness/sleep")} style={{ ...buttonStyle("#2b6cb0"), marginTop: "2rem" }}>
        🔙 Return to Sleep & Recovery Page
      </button>
    </div>
  );
};

// Styles
const statCardStyle = (bg) => ({
  flex: 1,
  padding: "1rem",
  borderRadius: "12px",
  color: "#fff",
  background: bg,
  textAlign: "center",
  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
});

const exerciseCardStyle = {
  background: "#f7fafc",
  padding: "1.5rem",
  borderRadius: "16px",
  boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
  transition: "transform 0.3s",
};

const buttonStyle = (bgColor) => ({
  padding: "0.5rem 1rem",
  borderRadius: "8px",
  border: "none",
  background: bgColor,
  color: "#fff",
  cursor: "pointer",
  fontWeight: "bold",
});

export default SleepRecovery;
