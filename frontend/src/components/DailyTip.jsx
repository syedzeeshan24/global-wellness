import React, { useEffect, useState } from "react";

const tips = [
  "Take a 5-min walk every 2 hours.",
  "Drink at least 8 glasses of water.",
  "Practice deep breathing for 5 minutes.",
  "Write down 3 things you are grateful for today."
];

const DailyTip = () => {
  const [tip, setTip] = useState("");
  useEffect(() => {
    const index = new Date().getDate() % tips.length;
    setTip(tips[index]);
  }, []);
  return (
    <div style={{ padding: "15px", background: "#fff3e0", borderRadius: "8px", marginBottom: "20px" }}>
      <h4>💡 Daily Wellness Tip</h4>
      <p>{tip}</p>
    </div>
  );
};

export default DailyTip;
