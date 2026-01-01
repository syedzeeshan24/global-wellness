// src/pages/ai/AIWellnessCoach.jsx
import React, { useState, useMemo, useEffect } from "react";
import { 
  Container, Paper, Typography, Button, TextField, Grid, Card, CardContent, 
  Switch, FormControlLabel, LinearProgress, Box, Divider, Tooltip 
} from "@mui/material";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import { saveAs } from "file-saver";
import dayjs from "dayjs";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip as ChartTooltip, Legend } from "chart.js";
import { Bar, Line } from "react-chartjs-2";
import { createTheme, ThemeProvider } from "@mui/material/styles";

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, ChartTooltip, Legend);

// Badge milestones
const BADGES = [
  { streak: 5, name: "5-Day Streak 🏅" },
  { streak: 10, name: "10-Day Streak 🏆" },
  { streak: 20, name: "20-Day Streak 🥇" },
  { streak: 50, name: "50-Day Streak 🌟" },
];

const AIWellnessCoach = () => {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [history, setHistory] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [weeklySummary, setWeeklySummary] = useState("");
  const [badges, setBadges] = useState([]);
  const [goals, setGoals] = useState({ exercise: 0, water: 0, meditation: 0, sleep: 0 });

  // Ask AI Coach
  const handleAskCoach = () => {
    if (!question) return;
    const aiResponse = generateAIResponse(question, history);
    setResponse(aiResponse);

    const newEntry = { question, response: aiResponse, timestamp: dayjs().format("YYYY-MM-DD HH:mm") };
    const updatedHistory = [newEntry, ...history];
    setHistory(updatedHistory);
    setQuestion("");

    updateBadges(updatedHistory);
  };

  // Simulated AI responses with context
  const generateAIResponse = (question, history) => {
    const suggestions = [
      "Focus on balanced exercise, mindful nutrition, and restorative sleep.",
      "Try a 10-minute meditation session today.",
      "Remember to drink enough water and take short movement breaks.",
      "Track your meals and sleep to optimize your wellness habits."
    ];
    const lastSuggestion = history.length ? history[0].response : "";
    let suggestion = suggestions[Math.floor(Math.random() * suggestions.length)];
    if (suggestion === lastSuggestion) suggestion = suggestions[(Math.floor(Math.random() * suggestions.length) + 1) % suggestions.length];
    return `AI Coach Suggestion for "${question}": ${suggestion}`;
  };

  // Update badges
  const updateBadges = (history) => {
    const currentStreak = history.length;
    const earned = BADGES.filter(b => currentStreak >= b.streak && !badges.includes(b.name)).map(b => b.name);
    if (earned.length > 0) setBadges([...badges, ...earned]);
  };

  // Weekly summary
  useEffect(() => {
    if (!history.length) return;
    const last7 = history.slice(0, 7);
    const summary = `This week you asked ${last7.length} questions. Focus areas: ${last7.map(h => h.response.split(":")[1]).join("; ")}`;
    setWeeklySummary(summary);
  }, [history]);

  // Download history
  const handleDownloadHistory = () => {
    if (!history.length) return;
    const blob = new Blob(
      history.map((entry, i) => `Q${i + 1}: ${entry.question}\nA${i + 1}: ${entry.response}\nTime: ${entry.timestamp}\n\n`),
      { type: "text/plain" }
    );
    saveAs(blob, "ai_wellness_history.txt");
  };

  // Charts
  const chartData = useMemo(() => ({
    labels: history.map((_, i) => `Q${i + 1}`),
    datasets: [
      {
        label: "Response Length",
        data: history.map(e => e.response.length),
        backgroundColor: "rgba(76, 175, 80, 0.6)",
        borderRadius: 4,
      },
      {
        label: "Questions Over Time",
        data: history.map((_, i) => i + 1),
        type: "line",
        borderColor: "rgba(2, 136, 209, 0.8)",
        backgroundColor: "rgba(2, 136, 209, 0.4)",
        tension: 0.4,
      },
    ]
  }), [history]);

  const theme = useMemo(() => createTheme({
    palette: { mode: darkMode ? "dark" : "light", primary: { main: "#4caf50" }, secondary: { main: "#0288d1" } },
    typography: { fontFamily: "Roboto, sans-serif" },
  }), [darkMode]);

  const streak = useMemo(() => history.length, [history]);

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="lg" sx={{ mt: 5, mb: 5 }}>
        <Paper sx={{ p: 5, borderRadius: 5, boxShadow: 12 }}>
          <Grid container justifyContent="space-between" alignItems="center">
            <Typography variant="h3" sx={{ fontWeight: "bold" }}>AI Wellness Coach</Typography>
            <FormControlLabel control={<Switch checked={darkMode} onChange={() => setDarkMode(!darkMode)} />} label="Dark Mode"/>
          </Grid>

          <Typography sx={{ mt: 3, fontSize: "1.2rem" }}>Ask your AI coach about wellness, habits, and lifestyle.</Typography>

          {/* Question Input */}
          <Grid container spacing={2} sx={{ mt: 3 }}>
            <Grid item xs={12} md={9}>
              <TextField fullWidth variant="outlined" placeholder="Type your question..." value={question} onChange={e => setQuestion(e.target.value)} />
            </Grid>
            <Grid item xs={12} md={3}>
              <Button variant="contained" color="success" fullWidth onClick={handleAskCoach} sx={{ height: "100%" }}>Ask Coach</Button>
            </Grid>
          </Grid>

          {/* AI Response */}
          {response && (
            <Card sx={{ mt: 3, p: 3, background: "linear-gradient(135deg, #e6f4ea 0%, #c8f1d1 100%)", borderRadius: 3 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1 }}>AI Response:</Typography>
              <Typography>{response}</Typography>
            </Card>
          )}

          {/* Streak & Badges */}
          <Box sx={{ mt: 3, display: "flex", alignItems: "center", gap: 1 }}>
            <Typography variant="h6">Interaction Streak: {streak} day(s)</Typography>
            <EmojiEventsIcon sx={{ color: "#FFD700", fontSize: 32 }} />
          </Box>

          {badges.length > 0 && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="h6">Achievements Unlocked:</Typography>
              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mt: 1 }}>
                {badges.map((b, i) => <Card key={i} sx={{ p: 1.5, background: "#fff7e6", borderRadius: 2 }}>{b}</Card>)}
              </Box>
            </Box>
          )}

          {/* History */}
          {history.length > 0 && (
            <>
              <Button variant="contained" color="primary" sx={{ mt: 3 }} onClick={handleDownloadHistory}>Download Q&A History</Button>

              <Typography variant="h5" sx={{ mt: 4, mb: 2 }}>Your Q&A History</Typography>
              {history.map((entry, idx) => (
                <Card key={idx} sx={{ p: 2, mt: 2, background: "linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%)", borderRadius: 3 }}>
                  <CardContent>
                    <Typography variant="subtitle2" sx={{ fontWeight: "bold" }}>Q: {entry.question}</Typography>
                    <Typography variant="body1" sx={{ mt: 0.5 }}>A: {entry.response}</Typography>
                    <Typography variant="caption" sx={{ display: "block", mt: 1 }}>Time: {entry.timestamp}</Typography>
                    <LinearProgress variant="determinate" value={Math.min(entry.response.length, 100)} sx={{ mt: 1, height: 10, borderRadius: 5 }}/>
                  </CardContent>
                </Card>
              ))}

              <Divider sx={{ mt: 4, mb: 2 }} />

              {/* Charts */}
              <Typography variant="h5" sx={{ mb: 2 }}>Progress Visualization</Typography>
              <Line data={chartData} options={{ responsive: true, plugins: { legend: { position: "top" } } }} />

              {/* Weekly Summary */}
              <Paper sx={{ mt: 4, p: 3, background: "linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)", borderRadius: 3 }}>
                <Typography variant="h6" sx={{ mb: 1 }}>Weekly Summary</Typography>
                <Typography>{weeklySummary}</Typography>
              </Paper>
            </>
          )}

          {/* Premium Features Panel */}
          <Paper sx={{ mt: 4, p: 3, background: "linear-gradient(135deg, #fff4e0 0%, #ffe0b2 100%)", borderRadius: 3 }}>
            <Typography variant="h5" sx={{ mb: 2 }}>Premium Features</Typography>
            <ul>
              <li>📈 Track all your Q&A and wellness habits over time.</li>
              <li>📝 Personalized weekly wellness summaries with actionable tips.</li>
              <li>🤖 AI-driven recommendations tailored to your lifestyle patterns.</li>
              <li>📊 Interactive charts to visualize progress and streaks.</li>
              <li>🎨 Premium themes with dark/light mode and smooth gradients.</li>
              <li>🏆 Unlock badges for milestones and streak achievements.</li>
              <li>🎯 Set and track daily wellness goals with progress bars.</li>
            </ul>
            <Typography sx={{ color: "#b45309", mt: 2, fontWeight: "bold" }}>
              Upgrade to premium to unlock all advanced AI coaching features!
            </Typography>
          </Paper>
        </Paper>
      </Container>
    </ThemeProvider>
  );
};

export default AIWellnessCoach;
