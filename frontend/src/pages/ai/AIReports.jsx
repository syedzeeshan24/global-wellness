// src/pages/ai/AIReports.jsx
import React, { useState } from "react";

const AIReports = () => {
  const [reportsGenerated, setReportsGenerated] = useState(false);
  const [reportsData, setReportsData] = useState([]);
  const [selectedMetric, setSelectedMetric] = useState("sleep");

  const handleGenerateReports = () => {
    // Simulated AI-generated report data
    const data = [
      { week: 1, sleep: 7.2, nutrition: 8, exercise: 4 },
      { week: 2, sleep: 6.8, nutrition: 7, exercise: 3 },
      { week: 3, sleep: 7.5, nutrition: 8.5, exercise: 5 },
    ];
    setReportsData(data);
    setReportsGenerated(true);
  };

  const handleDownloadReport = () => {
    if (!reportsGenerated) return;
    const blob = new Blob(
      reportsData.map(
        (item) =>
          `Week ${item.week} - Sleep: ${item.sleep}h, Nutrition Score: ${item.nutrition}, Exercise Sessions: ${item.exercise}\n`
      ),
      { type: "text/plain" }
    );
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "AI_Wellness_Reports.txt";
    link.click();
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>AI Reports</h2>
      <p>Detailed AI-generated wellness reports and analytics.</p>

      {!reportsGenerated ? (
        <button
          onClick={handleGenerateReports}
          style={{
            marginTop: "1rem",
            padding: "0.5rem 1rem",
            background: "#3b82f6",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Generate Reports
        </button>
      ) : (
        <div style={{ marginTop: "1.5rem" }}>
          <h3>Weekly Reports</h3>

          <div style={{ margin: "1rem 0" }}>
            <label style={{ marginRight: "10px" }}>Select Metric:</label>
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value)}
              style={{ padding: "0.25rem 0.5rem" }}
            >
              <option value="sleep">Sleep (hours)</option>
              <option value="nutrition">Nutrition (score)</option>
              <option value="exercise">Exercise (sessions)</option>
            </select>
          </div>

          <ul>
            {reportsData.map((weekData) => (
              <li key={weekData.week}>
                Week {weekData.week} - {selectedMetric.charAt(0).toUpperCase() + selectedMetric.slice(1)}: {weekData[selectedMetric]}
              </li>
            ))}
          </ul>

          <div style={{ marginTop: "1rem" }}>
            <button
              onClick={handleDownloadReport}
              style={{
                padding: "0.5rem 1rem",
                background: "#f59e0b",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Download Report
            </button>
          </div>

          {/* Premium Features Section */}
          <div
            style={{
              marginTop: "2rem",
              padding: "1rem",
              border: "1px solid #ccc",
              borderRadius: "8px",
              background: "#f0fdf4",
            }}
          >
            <h3>Premium Features:</h3>
            <ul>
              <li>Generate interactive weekly, monthly, and yearly reports</li>
              <li>Advanced visualizations and charts for all metrics</li>
              <li>AI-driven trend analysis and recommendations</li>
              <li>Download all reports for offline tracking</li>
              <li>Compare current data with previous periods</li>
            </ul>
            <p style={{ color: "#16a34a" }}>
              Upgrade to premium to unlock all advanced analytics features!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIReports;
