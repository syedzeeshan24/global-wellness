import React, { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const MoodGraph = ({ userId }) => {
  const [moodData, setMoodData] = useState([]);
  const moodMap = { Sad: 1, Neutral: 2, Happy: 3, Excited: 4 };

  useEffect(() => {
    if (userId) fetchMoods();
  }, [userId]);

  const fetchMoods = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/moods?userId=${userId}`);
      if (!res.ok) throw new Error("Failed to fetch moods");
      const data = await res.json();
      // Convert moods to numeric scores for the chart
      const chartData = data.map(m => ({
        date: new Date(m.date).toLocaleDateString(),
        moodScore: moodMap[m.mood] || 2
      }));
      setMoodData(chartData);
    } catch (err) {
      console.error(err);
    }
  };

  if (!userId) return <p>Please log in to see your mood progress.</p>;

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={moodData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis domain={[1, 4]} ticks={[1, 2, 3, 4]} />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="moodScore" stroke="#82ca9d" />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default MoodGraph;
