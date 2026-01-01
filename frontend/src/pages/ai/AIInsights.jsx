// src/pages/ai/AIInsights.jsx
import React, { useState, useMemo } from "react";
import {
  Container, Paper, Typography, Button, Grid, Card, CardContent,
  LinearProgress, Switch, FormControlLabel, Tooltip, IconButton
} from "@mui/material";
import { Bar, Line } from "react-chartjs-2";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import InfoIcon from "@mui/icons-material/Info";
import { saveAs } from "file-saver";
import dayjs from "dayjs";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement,
  Title, Tooltip as ChartTooltip, Legend
} from "chart.js";
import { createTheme, ThemeProvider } from "@mui/material/styles";

ChartJS.register(
  CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, ChartTooltip, Legend
);

// Advanced premium templates
const premiumTemplates = [
  { name: "Glass + Neon", style: { background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)", borderRadius: 6, boxShadow: "0 0 20px #3b82f6, 0 0 40px #22c55e", color: "#fff", transition: "all 0.4s" } },
  { name: "Animated Gradient", style: { background: "linear-gradient(270deg, #fbc2eb, #a6c1ee)", borderRadius: 6, backgroundSize: "400% 400%", animation: "gradientAnimation 15s ease infinite", color: "#111" } },
  { name: "3D Floating", style: { background: "#fff", borderRadius: 6, boxShadow: "10px 10px 30px rgba(0,0,0,0.2)", transition: "transform 0.3s", "&:hover": { transform: "rotateX(5deg) rotateY(5deg) scale(1.03)" } } },
  { name: "Glass Frosted Shadow", style: { background: "rgba(255,255,255,0.15)", backdropFilter: "blur(15px)", borderRadius: 6, boxShadow: "0 10px 40px rgba(0,0,0,0.3)" } },
  { name: "Dark Neon Futuristic", style: { background: "#111", borderRadius: 6, color: "#0ff", boxShadow: "0 0 20px #0ff, 0 0 40px #ff0" } }
];

const AIInsights = () => {
  const [insightsGenerated, setInsightsGenerated] = useState(false);
  const [customMessage, setCustomMessage] = useState("");
  const [metrics, setMetrics] = useState({ sleep: "", nutrition: "", exercise: "" });
  const [savedInsights, setSavedInsights] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [premiumMode, setPremiumMode] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(0);

  const [goals, setGoals] = useState({ sleep: 8, nutrition: 8, exercise: 5 });

  // AI-powered recommendations based on trends
  const generateRecommendations = (metric) => {
    if (!premiumMode) return "Upgrade to premium for AI tips!";
    const tips = {
      sleep: ["Try to go to bed earlier to hit 8h", "Limit caffeine after 3PM", "Consistency is key for sleep quality"],
      nutrition: ["Increase protein intake", "Add more green vegetables", "Reduce processed sugar"],
      exercise: ["Add 10 min cardio daily", "Incorporate strength training", "Stretch before and after workouts"]
    };
    return tips[metric][Math.floor(Math.random() * tips[metric].length)];
  };

  // Generate basic AI insights
  const handleGenerateInsights = () => {
    const newInsights = {
      sleep: "You averaged 7.2 hours of sleep per night. Keep it consistent.",
      nutrition: "Balanced diet but slightly increase protein intake.",
      exercise: "You completed 4 workouts. Add 1 more for consistency."
    };
    setMetrics(newInsights);
    setCustomMessage("Your personalized wellness insights are ready!");
    setInsightsGenerated(true);
  };

  const handleSaveInsights = () => {
    if (metrics.sleep || metrics.nutrition || metrics.exercise) {
      setSavedInsights([...savedInsights, { ...metrics, date: dayjs().format("YYYY-MM-DD") }]);
      setInsightsGenerated(false);
      setMetrics({ sleep: "", nutrition: "", exercise: "" });
      setCustomMessage("");
    }
  };

  const handleDownloadTXT = () => {
    if (savedInsights.length === 0) return;
    const blob = new Blob(
      savedInsights.map((insight, i) =>
        `Insight ${i + 1} (${insight.date}):\nSleep: ${insight.sleep}\nNutrition: ${insight.nutrition}\nExercise: ${insight.exercise}\n\n`
      ),
      { type: "text/plain" }
    );
    saveAs(blob, "wellness_insights.txt");
  };

  const handleDownloadPDF = async () => {
    const input = document.getElementById("premium-dashboard");
    const canvas = await html2canvas(input);
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF();
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("premium_wellness_report.pdf");
  };

  const chartData = useMemo(() => ({
    labels: ["Sleep", "Nutrition", "Exercise"],
    datasets: [
      { type: "bar", label: "Current Week Metrics", data: [metrics.sleep ? 7.2 : 0, metrics.nutrition ? 8 : 0, metrics.exercise ? 4 : 0], backgroundColor: ["#22c55e", "#3b82f6", "#f59e0b"] },
      premiumMode && { type: "line", label: "Goals", data: [goals.sleep, goals.nutrition, goals.exercise], borderColor: "#ef4444", borderWidth: 2, fill: false, tension: 0.3 }
    ].filter(Boolean)
  }), [metrics, premiumMode, goals]);

  const weeklyTrendData = useMemo(() => {
    const labels = Array.from({ length: 7 }, (_, i) => dayjs().subtract(6 - i, "day").format("ddd"));
    return {
      labels,
      datasets: [
        { label: "Sleep Trend", data: labels.map(() => 6 + Math.random() * 2), borderColor: "#22c55e", backgroundColor: "#22c5533", fill: true, tension: 0.3 },
        { label: "Exercise Trend", data: labels.map(() => 3 + Math.random() * 2), borderColor: "#f59e0b", backgroundColor: "#f59e0b33", fill: true, tension: 0.3 }
      ]
    };
  }, []);

  const theme = useMemo(() => createTheme({
    palette: { mode: darkMode ? "dark" : "light", primary: { main: "#4caf50" }, secondary: { main: "#ff9800" } }
  }), [darkMode]);

  const streak = useMemo(() => savedInsights.length, [savedInsights]);

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="lg" sx={{ mt: 5 }} id="premium-dashboard">
        <Paper sx={{ p: 4, borderRadius: 3 }} elevation={6}>
          <Grid container justifyContent="space-between" alignItems="center">
            <Typography variant="h4">AI Wellness Insights</Typography>
            <FormControlLabel control={<Switch checked={darkMode} onChange={() => setDarkMode(!darkMode)} />} label="Dark Mode" />
          </Grid>

          <Typography sx={{ mt: 2 }}>Get personalized AI insights about your wellness progress.</Typography>

          {!insightsGenerated ? (
            <Button variant="contained" color="success" sx={{ mt: 2 }} onClick={handleGenerateInsights}>Generate Insights</Button>
          ) : (
            <div>
              <Typography sx={{ mt: 2, fontWeight: "bold", color: "#065f46" }}>{customMessage}</Typography>

              <Grid container spacing={2} sx={{ mt: 2 }}>
                {["sleep", "nutrition", "exercise"].map((key) => {
                  const template = premiumTemplates[selectedTemplate % premiumTemplates.length].style;
                  const titleMap = { sleep: "Sleep", nutrition: "Nutrition", exercise: "Exercise" };
                  const icons = { sleep: "🛌", nutrition: "🥗", exercise: "🏃‍♂️" };
                  const progressMap = { sleep: 72, nutrition: 80, exercise: 50 };

                  return (
                    <Grid item xs={12} md={4} key={key}>
                      <Card sx={{ p: 2, ...template }}>
                        <CardContent>
                          <Grid container alignItems="center" spacing={1}>
                            <Grid item><Typography variant="h6">{titleMap[key]} {icons[key]}</Typography></Grid>
                            <Grid item>
                              <Tooltip title={premiumMode ? generateRecommendations(key) : "Upgrade to premium for AI tips"}>
                                <IconButton size="small"><InfoIcon /></IconButton>
                              </Tooltip>
                            </Grid>
                          </Grid>
                          <Typography sx={{ mt: 1 }}>{metrics[key]}</Typography>
                          <LinearProgress variant="determinate" value={progressMap[key]} sx={{ mt: 1, height: 10, borderRadius: 5 }} />
                          {premiumMode && <Typography variant="caption" sx={{ mt: 1, display: "block" }}>Goal: {goals[key]}</Typography>}
                        </CardContent>
                      </Card>
                    </Grid>
                  );
                })}
              </Grid>

              <Typography sx={{ mt: 2 }}>Current Streak: {streak} day(s) <EmojiEventsIcon sx={{ color: "#FFD700" }} /></Typography>

              <Grid container spacing={2} sx={{ mt: 2 }}>
                <Grid item xs={12} md={6}>
                  <Typography variant="h6">Insight Metrics Chart</Typography>
                  <Bar data={chartData} options={{ responsive: true, plugins: { legend: { position: "top" } } }} />
                </Grid>
                {premiumMode && (
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6">Weekly Trends</Typography>
                    <Line data={weeklyTrendData} options={{ responsive: true, plugins: { legend: { position: "top" } } }} />
                  </Grid>
                )}
              </Grid>

              <Grid container spacing={2} sx={{ mt: 2 }}>
                <Grid item><Button variant="contained" color="primary" onClick={handleSaveInsights}>Save Insights</Button></Grid>
                <Grid item><Button variant="contained" color="warning" onClick={handleDownloadTXT}>Download TXT</Button></Grid>
                {premiumMode && <Grid item><Button variant="contained" color="secondary" onClick={handleDownloadPDF}>Download PDF Report</Button></Grid>}
                <Grid item><Button variant="outlined" onClick={() => setSelectedTemplate(selectedTemplate + 1)}>Switch Template</Button></Grid>
              </Grid>

              <Paper sx={{ mt: 3, p: 2, background: premiumMode ? "#fef3c7" : "#f0fdf4" }}>
                <Grid container justifyContent="space-between" alignItems="center">
                  <Typography variant="h6">Premium Features:</Typography>
                  <FormControlLabel control={<Switch checked={premiumMode} onChange={() => setPremiumMode(!premiumMode)} />} label="Enable Premium Mode" />
                </Grid>
                <ul>
                  <li>5+ ultra-premium card templates: Glass+Neon, Animated Gradient, 3D Floating, Frosted Glass, Dark Neon</li>
                  <li>Dynamic goal tracking and KPI overlay</li>
                  <li>7-day, 30-day, monthly trends for all metrics</li>
                  <li>AI-powered recommendations for wellness optimization</li>
                  <li>Download full PDF reports with charts & tips</li>
                  <li>Gamified streaks and badges</li>
                  <li>Hover animations, tilt, glow, and dynamic template switching</li>
                </ul>
                <Typography sx={{ color: "#16a34a" }}>Upgrade to premium to unlock all advanced insights and features!</Typography>
              </Paper>
            </div>
          )}
        </Paper>
      </Container>
    </ThemeProvider>
  );
};

export default AIInsights;
