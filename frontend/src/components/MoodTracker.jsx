import React, { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const MoodTracker = ({ userId }) => {
  const [moods, setMoods] = useState([]);
  const [moodInput, setMoodInput] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState(null);

  const moodMap = { Sad: 1, Neutral: 2, Happy: 3, Excited: 4 };

  useEffect(() => {
    if (userId) fetchMoods();
  }, [userId]);

  const fetchMoods = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/moods?userId=${userId}`);
      if (!res.ok) throw new Error("Failed to fetch moods");
      const data = await res.json();
      setMoods(data);
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  const addMood = async () => {
    if (!moodInput.trim()) {
      setError("Please enter a mood");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/moods", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mood: moodInput, note, userId })
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to add mood");
      }
      setMoodInput("");
      setNote("");
      setError(null);
      fetchMoods(); // refresh chart
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  const chartData = moods.map(m => ({
    date: new Date(m.date).toLocaleDateString(),
    moodValue: moodMap[m.mood] || 2,
    moodLabel: m.mood
  }));

  return (
    <div style={{ margin: "20px" }}>
      <h2>Daily Mood Tracker</h2>

      {!userId && <p>Please log in to track your mood.</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {userId && (
        <div style={{ marginBottom: "10px" }}>
          <input
            placeholder="Mood (Sad, Neutral, Happy, Excited)"
            value={moodInput}
            onChange={e => setMoodInput(e.target.value)}
          />
          <input
            placeholder="Optional note"
            value={note}
            onChange={e => setNote(e.target.value)}
          />
          <button onClick={addMood}>Add Mood</button>
        </div>
      )}

      {moods.length > 0 ? (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis
              domain={[1, 4]}
              ticks={[1, 2, 3, 4]}
              tickFormatter={val => Object.keys(moodMap).find(key => moodMap[key] === val)}
            />
            <Tooltip formatter={(value, name, props) => props.payload.moodLabel} />
            <Line type="monotone" dataKey="moodValue" stroke="#4caf50" />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        userId && <p>No moods logged yet.</p>
      )}
    </div>
  );
};

export default MoodTracker;
